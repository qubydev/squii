import { FaCode, FaDatabase, FaSpinner, FaTerminal, FaTimes } from "react-icons/fa";
import { Button } from "./ui/button";

export function StepDetailView({ step, onClose }: { step: any | null, onClose: () => void }) {
    if (!step) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-8 text-center animate-in fade-in duration-500">
                <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                    <FaTerminal size={24} className="opacity-40" />
                </div>
                <h3 className="font-semibold mb-2">No Step Selected</h3>
                <p className="text-sm max-w-xs opacity-80">Click on an execution step in the chat to inspect the detailed inputs and outputs.</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col overflow-hidden animate-in slide-in-from-right-4 duration-300">

            {/* Header */}

            <div className="p-4 border-b bg-muted/10 flex justify-between items-start">
                <div className="flex items-center gap-3">
                    {step.name === 'runSQL' && (
                        <div className="border border-red-400 p-2 rounded-lg text-red-400">
                            <FaDatabase />
                        </div>
                    )}
                    <div>
                        <h2 className="font-bold text-sm leading-tight">{step.name}</h2>
                        <span className="text-[10px] text-muted-foreground font-mono">ID: {step.id.slice(0, 8)}</span>
                    </div>
                </div>

                {/* Close Button */}

                <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 rounded-full hover:bg-destructive/10 hover:text-destructive -mr-1"
                    onClick={onClose}
                >
                    <FaTimes size={12} />
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">

                {step.name === "runSQL" && (
                    <>

                        {/* Input Section */}

                        < div className="bg-slate-950 rounded-lg overflow-hidden border border-slate-800 group">
                            <div className="px-3 py-1.5 bg-slate-900/50 border-b border-slate-800 flex justify-between items-center">
                                <span className="text-[10px] text-slate-400 font-mono">Query</span>
                            </div>
                            <pre className="p-3 text-xs text-slate-50 font-mono overflow-x-auto whitespace-pre-wrap selection:bg-blue-500/30">
                                <span className="text-green-400">{step.args.query}</span>
                            </pre>
                        </div>

                        {/* Output Section */}

                        {step.status === "pending" ? (
                            <div className="p-2">
                                <FaSpinner className="animate-spin text-primary" />
                            </div>
                        ) : (
                            <div className="bg-slate-950 rounded-lg overflow-hidden border border-slate-800 group">
                                <div className="px-3 py-1.5 bg-slate-900/50 border-b border-slate-800 flex justify-between items-center">
                                    <span className="text-[10px] text-slate-400 font-mono">
                                        {step.status === "failed" ? "Error" : "Output"}
                                    </span>
                                </div>
                                <pre className="p-3 text-xs text-slate-50 font-mono overflow-x-auto whitespace-pre-wrap selection:bg-blue-500/30">
                                    {step.status === "failed" ? (
                                        <div className="text-red-400">{step.error}</div>
                                    ) : (
                                        <div className="text-green-400">
                                            {typeof step.result === "string"
                                                ? step.result
                                                : JSON.stringify(step.result, null, 2)}
                                        </div>
                                    )}
                                </pre>
                            </div>
                        )}

                    </>
                )}
            </div >
        </div >
    )
}