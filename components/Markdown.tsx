import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

// Raw HTML in markdown is not rendered (react-markdown default), so content can't inject scripts.
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="prose prose-zinc max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-a:underline-offset-4 prose-img:rounded-lg prose-pre:rounded-lg">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeHighlight, { detect: true, ignoreMissing: true }]]}
        components={{
          a: ({ href, ...props }) =>
            href?.startsWith("http") ? (
              <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
            ) : (
              <a href={href} {...props} />
            ),
          // eslint-disable-next-line @next/next/no-img-element
          img: ({ alt, ...props }) => <img alt={alt ?? ""} loading="lazy" {...props} />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
