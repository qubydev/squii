import { ChatOpenAI } from "@langchain/openai"

export const model = new ChatOpenAI({
    apiKey: process.env.LONGCAT_API_KEY!,
    model: process.env.LONGCAT_MODEL!,
    configuration: {
        baseURL: process.env.LONGCAT_BASE_URL_OPENAI!,
    },
})