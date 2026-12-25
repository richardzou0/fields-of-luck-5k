import type { SiteContent } from "@/content/site";
import { ArtImage } from "@/components/ArtImage";
import { ContactForm } from "@/components/Forms";
import { headline } from "@/lib/styles";

export function Contact({ content }: { content: SiteContent }) {
  const { contact } = content;
  return (
    <section id="contact" className="md:grid md:grid-cols-2">
      <div className="relative aspect-[390/340] overflow-hidden md:aspect-auto md:min-h-[clamp(36rem,55.556vw,64rem)]">
        <ArtImage photo={contact.photo} sizes="(min-width: 768px) 50vw, 100vw" drift />
      </div>
      <div className="flex flex-col gap-6 px-gutter py-16 md:pl-col md:py-[clamp(4rem,6.111vw,7rem)]">
        <h2 className={`${headline} text-contact`}>{contact.headline}</h2>
        <p className="text-[1.25rem] leading-[1.5] md:text-[1.375rem]">{contact.text}</p>
        <ContactForm labels={contact.fields} button={contact.button} />
      </div>
    </section>
  );
}
