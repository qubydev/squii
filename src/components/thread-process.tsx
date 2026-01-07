import { cn } from "@/lib/utils";
import { useState } from "react";
import { FaChevronRight, FaDatabase } from "react-icons/fa";
import { Badge } from "./ui/badge";


export function ThreadProcess({
    messages,
    onSelectStep,
    activeStepId
}: {
    messages: any[],
    onSelectStep: (step: any) => void,
    activeStepId: string | null
}) {
    const [isExpanded, setIsExpanded] = useState<boolean>(false);

    const steps: any = [];

    messages.forEach((msg) => {
        const isAIMessage = msg.type === "constructor" && msg.id.includes("AIMessage");
        const isToolMessage = msg.type === "constructor" && msg.id.includes("ToolMessage");

        if (isAIMessage) {
            const toolCalls = msg.kwargs?.tool_calls || [];

            toolCalls.forEach((call: any) => {
                steps.push({
                    ...call,
                    status: "pending"
                });
            });
        } else if (isToolMessage) {
            const toolCallId = msg.kwargs.tool_call_id;

            const stepIndex = steps.findIndex((step: any) => step.id === toolCallId);
            if (stepIndex !== -1) {
                const toolContent = JSON.parse(msg.kwargs.content || "null");
                const toolStatus = toolContent.error ? "failed" : "completed";

                steps[stepIndex] = {
                    ...steps[stepIndex],
                    result: msg.kwargs.content,
                    status: toolStatus,
                    error: toolContent.error ? JSON.parse(toolContent.error) : {}
                };
            }
        }
    });

    if (steps.length === 0) return null;

    return (
        <div className="my-2 border rounded-md bg-card overflow-hidden text-sm transition-all animate-in fade-in slide-in-from-bottom-2">

            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 w-full p-2 bg-muted/40 hover:bg-muted transition text-muted-foreground text-xs font-bold uppercase tracking-wider"
            >
                {isExpanded ? <FaChevronRight size={10} /> : <FaChevronRight size={10} />}
                <span>EXECUTION STEPS</span>
                <span className="ml-auto bg-muted-foreground/10 px-1.5 py-0.5 rounded text-[10px]">{steps.length}</span>
            </button>


            {isExpanded && (
                <div className="flex flex-col divide-y bg-background">
                    {steps.map((step: any) => {
                        const isActive = activeStepId === step.id;
                        return (
                            <div
                                key={step.id}
                                onClick={() => onSelectStep(step)}
                                className={cn(
                                    "p-3 flex gap-3 text-left cursor-pointer transition-colors hover:bg-muted/50 group",
                                    isActive && "bg-primary/10 hover:bg-primary/10"
                                )}
                            >
                                <div className="mt-0.5 shrink-0">
                                    {step.name === "runSQL" && (
                                        <div className="p-1.5 rounded-md flex items-center justify-center text-red-400 border border-red-400">
                                            <FaDatabase size={12} />
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 min-w-0 overflow-hidden flex flex-col justify-center">
                                    <div className="font-semibold text-xs mb-1.5">
                                        {step.name}
                                    </div>

                                    <div className="flex items-center">
                                        {step.status === "completed" ? (
                                            <Badge variant="success">Success</Badge>
                                        ) : step.status === "pending" ? (
                                            <Badge variant="warning">Pending</Badge>
                                        ) : (
                                            <Badge variant="error">Failed</Badge>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    );
}