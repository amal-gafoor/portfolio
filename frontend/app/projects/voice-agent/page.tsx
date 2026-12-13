import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { site } from "@/content/site";
import { AUDIO, ZIP, vad, type ClipResult } from "@/content/voice-agent";
import { Navbar } from "@/components/sections/Navbar";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: `${vad.title} | ${site.name}`,
  description: "ElevenLabs voice activity detection compared with my workflow on real Malayalam voices, with every clip to play and download.",
};

// Plays only when pressed (preload="none"), plus a download link.
function Clip({ file }: { file: string }) {
  const src = `${AUDIO}/${file}`;
  return (
    <div className="flex items-center gap-2">
      <audio src={src} controls preload="none" className="h-9 w-full min-w-0" />
      <a href={src} download className="shrink-0 text-muted-foreground hover:text-foreground" aria-label={`Download ${file}`}>
        <Download size={16} />
      </a>
    </div>
  );
}

function time(v: number | null, c: ClipResult) {
  return v === null ? `Not noticed (${c.afterSpeech.toFixed(1)} s of audio left)` : `${v.toFixed(2)} s`;
}

const th = "border-b px-3 py-2 text-left font-medium text-muted-foreground";
const td = "border-b px-3 py-2 align-middle";

type Group = { situation: string; rows: { file: string; eleven: string; mine: string; mineBold?: boolean }[] };

// Laptop: one table. Phone: each clip as a small card, so nothing scrolls sideways.
function Results({ groups }: { groups: Group[] }) {
  return (
    <>
      <div className="hidden md:block">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className={th}>Situation</th>
              <th className={th}>Audio</th>
              <th className={th}>ElevenLabs</th>
              <th className={th}>My workflow</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((g) =>
              g.rows.map((r, i) => (
                <tr key={r.file}>
                  {i === 0 && (
                    <td rowSpan={g.rows.length} className={`${td} max-w-[220px] align-top font-medium`}>
                      {g.situation}
                    </td>
                  )}
                  <td className={td}>
                    {/* fixed width, otherwise the table squeezes the player down to its menu button */}
                    <div className="w-[300px]">
                      <Clip file={r.file} />
                    </div>
                  </td>
                  <td className={td}>{r.eleven}</td>
                  <td className={`${td} ${r.mineBold === false ? "" : "font-semibold"}`}>{r.mine}</td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>

      <div className="space-y-8 md:hidden">
        {groups.map((g) => (
          <div key={g.situation}>
            <p className="mb-3 text-sm font-medium">{g.situation}</p>
            <div className="space-y-3">
              {g.rows.map((r, i) => (
                <div key={r.file} className="rounded-xl border p-3">
                  {g.rows.length > 1 && <p className="mb-2 font-mono text-xs text-muted-foreground">Clip {i + 1}</p>}
                  <Clip file={r.file} />
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground">ElevenLabs</p>
                      <p>{r.eleven}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">My workflow</p>
                      <p className={r.mineBold === false ? "" : "font-semibold"}>{r.mine}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function VoiceAgentPage() {
  return (
    <main className="mx-auto max-w-[1100px] px-6 pb-28 pt-16 md:px-12 lg:pt-10">
      <Navbar base="/" current="#projects" />
      <Link href="/#projects" className="relative z-[45] inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft size={14} /> Back to projects
      </Link>

      <Reveal className="mt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{vad.tag}</p>
        <h1 className="heading mt-3 text-3xl leading-tight md:text-5xl">{vad.title}</h1>
        {vad.intro.map((p) => (
          <p key={p} className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {p}
          </p>
        ))}
      </Reveal>

      <Reveal delay={0.08} className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border p-5">
          <p className="mb-3 text-sm font-medium">ElevenLabs settings used</p>
          <ul className="space-y-1 font-mono text-xs text-muted-foreground">
            {vad.elevenSettings.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border p-5">
          <p className="mb-3 text-sm font-medium">Where the voices come from</p>
          <ul className="space-y-2 text-sm">
            {vad.datasets.map((d) => (
              <li key={d.name}>
                <a href={d.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  {d.name}
                </a>
                <span className="text-muted-foreground">
                  {" "}
                  · {d.use} · {d.licence}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">All real people, no AI voices.</p>
        </div>
      </Reveal>

      <section className="mt-16">
        <h2 className="heading mb-6 text-2xl leading-tight">{vad.tableNote}</h2>
        <Results
          groups={vad.situations.map((g) => ({
            situation: g.situation,
            rows: g.clips.map((c) => ({ file: c.file, eleven: time(c.eleven, c), mine: time(c.mine, c) })),
          }))}
        />
      </section>

      <section className="mt-16">
        <h2 className="heading text-2xl leading-tight">{vad.background.title}</h2>
        <p className="mb-6 mt-3 text-muted-foreground">{vad.background.note}</p>
        <Results
          groups={vad.background.clips.map((c) => ({
            situation: c.situation,
            rows: [{ file: c.file, eleven: vad.background.result, mine: vad.background.result, mineBold: false }],
          }))}
        />
        <p className="mt-4 font-medium">{vad.background.failed}</p>
      </section>

      <section className="mt-16">
        <h2 className="heading text-2xl leading-tight">{vad.conversation.title}</h2>
        <p className="mb-6 mt-3 text-muted-foreground">{vad.conversation.note}</p>
        <Results
          groups={vad.conversation.clips.map((c) => ({
            situation: c.situation,
            rows: [{ file: c.file, eleven: `${c.eleven} of 6 sentences`, mine: `${c.mine} of 6 sentences` }],
          }))}
        />
        <Button asChild variant="outline" className="mt-10">
          <a href={ZIP} download>
            <Download size={16} /> Download all 14 clips
          </a>
        </Button>
      </section>
    </main>
  );
}
