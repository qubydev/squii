"use client"

import { useState } from "react"
import { SIdebarToggle } from "@/components/sidebar-toggle"
import { Button } from "@/components/ui/button"
import TextareaAutosize from 'react-textarea-autosize';
import { FaPlay } from "react-icons/fa";

export default function Page() {
    const [executing, setExecuting] = useState(false)
    const [question, setQuestion] = useState("")
    const [threads, setThreads] = useState<any[]>([
        {
            "id": "8d204930-413b-4132-8c82-f11cd860205e",
            "userId": "2a132107-e798-4f5f-8807-d9fc9fa2b1bb",
            "question": "what are the tables i have?",
            "answer": "Here are the tables in your database:\n\n1. verificationToken\n2. user\n3. account\n4. authenticator\n5. session\n6. thread\n\nThese tables appear to be part of an authentication and user management system, with tables for users, their accounts, authentication sessions, and verification tokens. There's also an authenticator table (likely for multi-factor authentication) and a thread table.",
            "finished": true,
            "createdAt": "2026-01-06T13:25:33.465Z",
            "updatedAt": "2026-01-06T13:25:33.465Z"
        },
        {
            "id": "8d204930-413b-4132-8c82-f11cd860205f",
            "userId": "2a132107-e798-4f5f-8807-d9fc9fa2b1bb",
            "question": "what are the tables i have?",
            "answer": "Here are the tables in your database:\n\n1. verificationToken\n2. user\n3. account\n4. authenticator\n5. session\n6. thread\n\nThese tables appear to be part of an authentication and user management system, with tables for users, their accounts, authentication sessions, and verification tokens. There's also an authenticator table (likely for multi-factor authentication) and a thread table.",
            "finished": true,
            "createdAt": "2026-01-06T13:25:33.465Z",
            "updatedAt": "2026-01-06T13:25:33.465Z"
        },
        {
            "id": "8d204930-413b-4132-8c82-f11cd860205g",
            "userId": "2a132107-e798-4f5f-8807-d9fc9fa2b1bb",
            "question": "what are the tables i have?",
            "answer": "Here are the tables in your database:\n\n1. verificationToken\n2. user\n3. account\n4. authenticator\n5. session\n6. thread\n\nThese tables appear to be part of an authentication and user management system, with tables for users, their accounts, authentication sessions, and verification tokens. There's also an authenticator table (likely for multi-factor authentication) and a thread table.",
            "finished": true,
            "createdAt": "2026-01-06T13:25:33.465Z",
            "updatedAt": "2026-01-06T13:25:33.465Z"
        },
        {
            "id": "8d204930-413b-4132-8c82-f11cd860205h",
            "userId": "2a132107-e798-4f5f-8807-d9fc9fa2b1bb",
            "question": "what are the tables i have?",
            "answer": "Here are the tables in your database:\n\n1. verificationToken\n2. user\n3. account\n4. authenticator\n5. session\n6. thread\n\nThese tables appear to be part of an authentication and user management system, with tables for users, their accounts, authentication sessions, and verification tokens. There's also an authenticator table (likely for multi-factor authentication) and a thread table.",
            "finished": true,
            "createdAt": "2026-01-06T13:25:33.465Z",
            "updatedAt": "2026-01-06T13:25:33.465Z"
        },
    ])

    const handleQuestionSubmit = async () => {
        try {
            setExecuting(true)
            setQuestion("")

            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ question }),
            })

            if (!response.ok) {
                throw new Error("Network response was not ok")
            }

            const data = await response.json()
            console.log("Response data:", data)

            setThreads((prevThreads) => [...prevThreads, data])

        } catch (error) {
            console.error("Error submitting question:", error)
            alert("There was an error submitting your question. Please try again.")
        } finally {
            setExecuting(false)
        }
    }

    return (
        <div className="p-4 h-screen flex flex-col gap-2">
            <SIdebarToggle />
            <div className="w-full flex-1 flex gap-2">

                <div className="h-full flex-1 border relative">
                    {threads.map(thread => {
                        return (
                            <div key={thread.id} className="p-2">
                                <h2 className="py-2 px-3 bg-muted inline-block rounded-sm">{thread.question}</h2>
                                {thread.finished && (
                                    <pre className="p-2 text-sm whitespace-pre-wrap wrap-break-word">
                                        {thread.answer}
                                    </pre>
                                )}

                            </div>
                        )
                    })}

                    <div className="absolute bottom-0 left-0 w-full p-2">
                        <label className="border rounded-sm block p-2 has-focus:ring transition bg-card">
                            <TextareaAutosize
                                className="w-full resize-none border-none! outline-none!"
                                minRows={3}
                                maxRows={8}
                                placeholder="Ask about database..."
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                            />
                            <div className="flex justify-end">
                                <Button
                                    size="icon"
                                    onClick={handleQuestionSubmit}
                                    disabled={executing || question.trim() === ""}
                                >
                                    <FaPlay />
                                </Button>
                            </div>
                        </label>
                    </div>
                </div>


                <div className="h-full flex-1 border">bb</div>

            </div>
        </div>
    )
}
