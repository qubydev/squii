import Markdown from "react-markdown";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';

export function MarkdownViewer({ content }: { content: string }) {

    return (
        <Markdown
            remarkPlugins={[remarkGfm]}
            components={{
                code({ node, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || "")
                    if (match) {
                        return (
                            <SyntaxHighlighter
                                PreTag="div"
                                language={match[1]}
                                style={oneDark}
                            >
                                {String(children).replace(/\n$/, "")}
                            </SyntaxHighlighter>
                        )
                    }

                    return (
                        <code {...props} className={className}>
                            {children}
                        </code>
                    )
                },
            }}
        >
            {content}
        </Markdown>
    )
}