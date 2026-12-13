import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { site, hero } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

// The chat (components/chat/Chat.tsx) is kept for later — it is just not shown on the page now.

export function Hero() {
  return (
    <section id="home" className="mx-auto flex min-h-[100svh] max-w-[1100px] flex-col px-6 pb-24 pt-16 md:px-12 lg:pt-8">
      {/* name + role — level with the top bar, above its frosted strip (z-40) */}
      <Reveal className="relative z-[45]">
        <h1 className="heading text-[40px] leading-[1.05] md:text-[56px]">{site.name}</h1>
        <p className="mt-2 font-mono text-base font-bold uppercase tracking-[0.2em] text-foreground/80 md:text-xl">
          {site.role}
        </p>
      </Reveal>

      {/* side by side, centred top-to-bottom in the rest of the screen:
          question + answer (left) · photo, email, place (right) */}
      <div className="flex flex-1 items-center py-12">
        <div className="grid w-full items-center gap-8 md:grid-cols-[1fr_auto] md:gap-12">
          <div className="min-w-0">
            <Reveal delay={0.08}>
              <p className="heading text-2xl leading-tight md:text-4xl">
                <span className="text-muted-foreground">Question: </span>
                {hero.question}
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-[680px] text-base leading-relaxed text-muted-foreground md:text-lg">
                {hero.answer} <span className="font-semibold text-foreground">{hero.closing}</span>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="order-first flex items-center gap-4 md:order-none md:flex-col md:items-end md:gap-3 md:text-right">
            <div className="h-[88px] w-[88px] shrink-0 md:h-[140px] md:w-[140px]">
              <Image
                src="/avatar.png"
                alt={site.name}
                width={288}
                height={288}
                priority
                sizes="140px"
                className="h-full w-full rounded-xl border object-cover"
              />
            </div>
            <div className="space-y-1 text-sm text-muted-foreground">
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-foreground md:justify-end">
                <Mail size={14} className="shrink-0" />
                {site.email}
              </a>
              <p className="flex items-center gap-2 md:justify-end">
                <MapPin size={14} className="shrink-0" />
                {site.location}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
