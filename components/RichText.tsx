import { Fragment } from "react";
import { PassesLink } from "@/components/PassesLink";
import { SmartLink } from "@/components/SmartLink";

// Copy can contain **bold** and [links](url). Everything else is plain text.
// A link to "#discount" opens the group discount form instead of going anywhere.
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
          if (href === "#discount") {
            return (
              <PassesLink key={i} className="font-bold whitespace-nowrap line-link">
                {link[1]}
              </PassesLink>
            );
          }
          return (
            <SmartLink
              key={i}
              href={href}
              className={`font-bold line-link ${href.startsWith("#") ? "whitespace-nowrap" : ""}`}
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
