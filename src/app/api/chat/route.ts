import { NextRequest, NextResponse } from 'next/server'
import { agent } from "@/lib/agent";
import { HumanMessage } from "@langchain/core/messages";

export async function POST(req: NextRequest) {
    const body = await req.json();

    const result = await agent.invoke({
        messages: [new HumanMessage(body.question)],
    });

    return NextResponse.json(result);
}
