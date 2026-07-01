import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import Image from "next/image";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-4xl font-bold mb-6 mt-8 text-alpha-ink">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl font-semibold mb-4 mt-8 text-alpha-ink">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl font-semibold mb-3 mt-6 text-alpha-ink">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-xl font-medium mb-2 mt-4 text-alpha-ink">{children}</h4>
    ),
    p: ({ children }) => (
      <p className="mb-4 leading-relaxed text-alpha-ink/90">{children}</p>
    ),
    a: ({ href, children }) => {
      const isExternal = href?.startsWith("http");
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-alpha-orange hover:text-alpha-flame underline underline-offset-2 transition-colors"
          >
            {children}
          </a>
        );
      }
      return (
        <Link
          href={href || "#"}
          className="text-alpha-orange hover:text-alpha-flame underline underline-offset-2 transition-colors"
        >
          {children}
        </Link>
      );
    },
    ul: ({ children }) => (
      <ul className="list-disc list-inside mb-4 space-y-2 text-alpha-ink/90">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside mb-4 space-y-2 text-alpha-ink/90">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-alpha-orange pl-4 my-4 italic text-alpha-muted">
        {children}
      </blockquote>
    ),
    code: ({ children, className }) => {
      const isInline = !className;
      if (isInline) {
        return (
          <code className="bg-alpha-charcoal px-1.5 py-0.5 rounded text-sm font-mono text-alpha-flame">
            {children}
          </code>
        );
      }
      return (
        <code className={`${className} font-mono`}>{children}</code>
      );
    },
    pre: ({ children }) => (
      <pre className="bg-alpha-charcoal p-4 rounded-lg overflow-x-auto my-4 text-sm">
        {children}
      </pre>
    ),
    img: ({ src, alt }) => (
      <Image
        src={src || ""}
        alt={alt || ""}
        width={800}
        height={400}
        className="rounded-lg my-6"
      />
    ),
    hr: () => <hr className="border-alpha-graphite my-8" />,
    table: ({ children }) => (
      <div className="overflow-x-auto my-4">
        <table className="w-full border-collapse">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border border-alpha-graphite bg-alpha-charcoal px-4 py-2 text-left font-semibold">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border border-alpha-graphite px-4 py-2">{children}</td>
    ),
    ...components,
  };
}
