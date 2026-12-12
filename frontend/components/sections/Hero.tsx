import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Chat } from "@/components/chat/Chat";

export function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[100svh] max-w-[1100px] flex-col justify-center px-5 pb-28 pt-16 md:px-8 lg:justify-start lg:pb-12 lg:pt-8"
    >
      {/* name + role: above the frosted top strip (z-40) so they are never blurred */}
      <Reveal className="relative z-[45]">
        <h1 className="text-[40px] font-semibold leading-[1.05] tracking-tight md:text-[56px]">{site.name}</h1>
        <p className="mt-2 font-mono text-sm uppercase tracking-[0.25em] text-muted-foreground md:text-base">
          {site.role}
        </p>
      </Reveal>

      {/* chat (left) + photo (right, vertically centred) */}
      <div className="mt-7 grid items-center gap-6 md:mt-9 md:grid-cols-[1fr_auto] md:gap-10">
        <Reveal delay={0.1} className="order-2 min-w-0 md:order-1">
          <Chat />
        </Reveal>

        <Reveal delay={0.05} className="order-1 md:order-2">
          <div className="h-[112px] w-[112px] md:h-[240px] md:w-[240px] lg:h-[280px] lg:w-[280px]">
            <Image
              src="/avatar.png"
              alt={site.name}
              width={512}
              height={512}
              priority
              sizes="(max-width: 768px) 112px, 280px"
              className="h-full w-full rounded-2xl border object-cover md:rounded-3xl"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
