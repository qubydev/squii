"use client"

import { useState, useRef, useEffect } from "react"
import { SIdebarToggle } from "@/components/sidebar-toggle"
import { Button } from "@/components/ui/button"
import TextareaAutosize from 'react-textarea-autosize';
import { FaPlay, FaSpinner } from "react-icons/fa";
import Markdown from "react-markdown";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';
import { ThreadProcess } from "@/components/thread-process";
import { StepDetailView } from "@/components/step-detail-view";
import { v4 as uuidv4 } from 'uuid';
import { MarkdownViewer } from "@/components/markdown-viewer";


export default function Page() {
    const [executing, setExecuting] = useState(false)
    const [question, setQuestion] = useState("")
    const [activeStep, setActiveStep] = useState<any | null>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    const [threads, setThreads] = useState<any[]>([])

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [threads, executing]);

    const handleQuestionSubmit = async () => {
        if (!question.trim()) return;

        setExecuting(true);

        const questionId = uuidv4();
        const currentQuestion = question;
        setQuestion("");

        setThreads((prevThreads) => [...prevThreads, {
            id: questionId,
            question: currentQuestion,
            messages: [],
            answer: "",
            finished: false,
        }]);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ question: currentQuestion }),
            });

            if (!response.ok) {
                throw new Error("Network response was not ok");
            }

            const data = await response.json();

            setThreads((prevThreads) => prevThreads.map(thread => {
                if (thread.id === questionId) {
                    return {
                        ...thread,
                        messages: data.messages,
                        answer: data.answer,
                        finished: true,
                    };
                }
                return thread;
            }));

        } catch (error) {
            console.error("Error submitting question:", error);
            setQuestion(currentQuestion);

            setThreads((prevThreads) => prevThreads.map(thread => {
                if (thread.id === questionId) {
                    return {
                        ...thread,
                        finished: true,
                        answer: "Error: Unable to get response. Please try again.",
                    };
                }
                return thread;
            }));
        } finally {
            setExecuting(false);
        }
    }

    return (
        <div className="p-4 h-screen flex flex-col gap-2 bg-background">
            <SIdebarToggle />

            <div className="w-full flex-1 flex gap-4 overflow-hidden">

                {/* Left Panel: Chat Interface */}

                <div className="flex-1 flex flex-col relative rounded-xl border bg-muted/10 overflow-hidden pb-20">
                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 pb-32 flex flex-col gap-6 scroll-smooth">
                        {threads.map((thread, i) => (
                            <div key={thread.id || i} className="flex flex-col gap-2 w-full max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="self-end max-w-[85%]">
                                    <div className="bg-primary text-primary-foreground py-2 px-4 rounded-2xl rounded-tr-sm text-sm shadow">
                                        {thread.question}
                                    </div>
                                </div>
                                <div className="self-start max-w-[95%] w-full flex flex-col gap-2">

                                    {/* Intermediate Steps */}

                                    {thread.messages && thread.messages.length > 0 && (
                                        <ThreadProcess
                                            messages={thread.messages}
                                            onSelectStep={setActiveStep}
                                            activeStepId={activeStep?.id || null}
                                        />
                                    )}

                                    {/* Final Answer */}

                                    {thread.error ? (
                                        <div className="bg-card border p-4 rounded-2xl rounded-tl-sm">
                                            <span className="text-sm text-destructive">Error: {thread.error}</span>
                                        </div>
                                    ) : thread.finished ? (
                                        <div className="bg-card border p-4 rounded-2xl rounded-tl-sm animate-in fade-in markdown-container break-all">
                                            <MarkdownViewer content={thread.answer} />
                                        </div>
                                    ) : (
                                        <div className="bg-card border p-4 rounded-2xl rounded-tl-sm flex items-center gap-2">
                                            <FaSpinner className="animate-spin text-primary" />
                                            <span className="text-sm text-muted-foreground">Thinking...</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Chat Input */}

                    <div className="absolute bottom-0 left-0 w-full p-4 bg-linear-to-t from-background via-background to-transparent pt-10">
                        <label className="border rounded-xl flex flex-col p-1.5 transition-all bg-card shadow-lg max-w-2xl mx-auto focus-within:ring-2 ring-primary/20">
                            <TextareaAutosize
                                className="w-full resize-none border-none outline-none p-2 bg-transparent text-sm"
                                minRows={1} maxRows={8}
                                placeholder="Ask about your database..."
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey && !executing) {
                                        e.preventDefault();
                                        handleQuestionSubmit();
                                    }
                                }}
                            />
                            <div className="flex justify-end p-1">
                                <Button
                                    size="icon"
                                    className="h-8 w-8 rounded-lg"
                                    onClick={handleQuestionSubmit}
                                    disabled={executing || !question.trim()}
                                >
                                    {executing ? <FaSpinner className="animate-spin" size={10} /> : <FaPlay size={10} className="ml-0.5" />}
                                </Button>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Right Panel: Step Details (50% width) */}

                <div className="flex-1 border rounded-xl bg-card overflow-hidden">
                    <StepDetailView
                        step={activeStep}
                        onClose={() => setActiveStep(null)}
                    />
                </div>

            </div>
        </div>
    )
}