import { Fragment } from "react";
import { SmartLink } from "@/components/SmartLink";

// Copy can contain **bold** and [links](url). Everything else is plain text.
export function RichText({ text, registerUrl }: { text: string; registerUrl: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const href = link[2].replace("{registerUrl}", registerUrl);
          return (
            <SmartLink
              key={i}
              href={href}
              className={`font-bold underline-offset-4 hover:opacity-85 ${href.startsWith("#") ? "whitespace-nowrap" : ""}`}
            >
              {link[1]}
            </SmartLink>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
