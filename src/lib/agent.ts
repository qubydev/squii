import { model } from "./llm";
import { runSQL } from "./tools";
import { StateGraph, START, END, MessagesAnnotation, Annotation } from "@langchain/langgraph";
import { SystemMessage } from "@langchain/core/messages";
import { AIMessage, ToolMessage } from "@langchain/core/messages";
import { ToolNode } from "@langchain/langgraph/prebuilt";


// Augment the LLM with tools
const toolsByName = {
    [runSQL.name]: runSQL,
};
const tools = Object.values(toolsByName);
const modelWithTools = model.bindTools(tools);


// Step 2: Define state
const MessagesState = Annotation.Root({
    ...MessagesAnnotation.spec
});
type MessagesStateType = typeof MessagesState.State;


// Step 3: Define model node
async function llmCall(state: MessagesStateType) {
    return {
        messages: [await modelWithTools.invoke([
            new SystemMessage(
                "You are a helpful database management assistant. " +
                "You can perform operations on the PostgreSQL database by using the provided tools. " +
                "Use the tools when necessary to answer user queries accurately." +
                "Asume that the user is an expert SQL user, you have to find out things yourself." +
                "Always respond in markdown format."
            ),
            ...state.messages,
        ])]
    };
}


// Step 4: Define tool node
const toolNode = new ToolNode(tools);


// Step 5: Define logic to determine whether to end
async function shouldContinue(state: MessagesStateType) {
    const lastMessage = state.messages.at(-1);

    if (!lastMessage || !AIMessage.isInstance(lastMessage)) {
        return END;
    }

    if (lastMessage.tool_calls?.length) {
        return "toolNode";
    }

    return END;
}


// Step 6: Build and compile the agent
const agent = new StateGraph(MessagesState)
    .addNode("llmCall", llmCall)
    .addNode("toolNode", toolNode)
    .addEdge(START, "llmCall")
    .addConditionalEdges("llmCall", shouldContinue, ["toolNode", END])
    .addEdge("toolNode", "llmCall")
    .compile();


export { agent };