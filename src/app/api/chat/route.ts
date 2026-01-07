import { NextRequest, NextResponse } from 'next/server'
import { agent } from "@/lib/agent";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { auth } from '@/auth';
import { thread } from '@/db/schema';
import { db } from '@/db';
import { eq, desc } from 'drizzle-orm';

export async function POST(req: NextRequest) {
    const session = await auth();
    if (!session || !session.user || !session.user.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId: string = session.user.id;

    const body = await req.json();
    if (typeof body.question !== "string" || body.question.trim() === "") {
        return NextResponse.json({ error: "Question is required" }, { status: 400 });
    }

    const result = await agent.invoke({
        messages: [new HumanMessage(body.question)],
    });

    console.log("Agent result:", result);

    const lastMessage = result.messages[result.messages.length - 1];
    const finalAnswer = AIMessage.isInstance(lastMessage)
        ? (typeof lastMessage.content === 'string' ? lastMessage.content : JSON.stringify(lastMessage.content))
        : null;

    const [insertedThread] = await db.insert(thread).values({
        userId: userId,
        question: body.question,
        answer: finalAnswer,
        messages: JSON.stringify(result.messages),
    }).returning();

    return NextResponse.json({
        finished: true,
        ...insertedThread
    });
}

export async function GET(req: NextRequest) {
    const session = await auth();
    if (!session || !session.user || !session.user.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId: string = session.user.id;
    const threads = await db.select().from(thread).where(eq(thread.userId, userId)).orderBy(desc(thread.createdAt));

    return NextResponse.json(threads);
}