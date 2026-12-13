import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { site } from "@/content/site";
import { AUDIO, ZIP, voiceAgent as v } from "@/content/voice-agent";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: `${v.title} | ${site.name}`,
  description: "A Malayalam voice agent compared with ElevenLabs on real voices, with every test clip to play and download.",
};

// One clip: plays only when pressed (preload="none"), plus a download link.
function Clip({ file, label }: { file: string; label?: string }) {
  const src = `${AUDIO}/${file}`;
  return (
    <div className="flex items-center gap-2">
      {label && <span className="w-14 shrink-0 font-mono text-xs text-muted-foreground">{label}</span>}
      <audio src={src} controls preload="none" className="h-9 w-full min-w-0" />
      <a href={src} download className="shrink-0 text-muted-foreground hover:text-foreground" aria-label={`Download ${file}`}>
        <Download size={16} />
      </a>
    </div>
  );
}

function Clips({ files, title }: { files: string[]; title: string }) {
  return (
    <details className="mt-4 rounded-lg border p-4">
      <summary className="cursor-pointer text-sm font-medium">
        {title} ({files.length} clips)
      </summary>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {files.map((f, i) => (
          <Clip key={f} file={f} label={`#${i + 1}`} />
        ))}
      </div>
    </details>
  );
}

const th = "border-b px-3 py-2 text-left font-medium text-muted-foreground";
const td = "border-b px-3 py-3 align-top";

export default function VoiceAgentPage() {
  return (
    <main className="mx-auto max-w-[1000px] px-5 pb-24 pt-10 md:px-8">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft size={14} /> Back to projects
      </Link>

      <Reveal className="mt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{v.tag}</p>
        <h1 className="heading mt-3 text-3xl leading-tight md:text-5xl">{v.title}</h1>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">{v.intro}</p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{v.compared}</p>
        <Button asChild className="mt-6">
          <a href={ZIP} download>
            <Download size={16} /> Download all test audio (MP3, 6.6 MB)
          </a>
        </Button>
      </Reveal>

      <Reveal delay={0.08} className="mt-12 grid gap-4 md:grid-cols-3">
        {v.highlights.map((h) => (
          <div key={h.value} className="rounded-xl border p-5">
            <p className="heading text-3xl">{h.value}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.label}</p>
          </div>
        ))}
      </Reveal>

      <section className="mt-20">
        <SectionTitle kicker="Setup" title="How it was tested" />
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          {v.howTested.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <SectionTitle kicker="Test 1" title="The caller stops, the background doesn't" />
        <p className="mb-6 text-muted-foreground">
          The caller says one sentence and goes quiet while the background keeps talking. The agent should notice quickly that the caller is done.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className={th}>Situation</th>
                <th className={th}>ElevenLabs</th>
                <th className={th}>My agent</th>
              </tr>
            </thead>
            <tbody>
              {v.stop.rows.map((r) => (
                <tr key={r.situation}>
                  <td className={td}>{r.situation}</td>
                  <td className={td}>
                    {r.eleven.wait} to notice
                    <br />
                    <span className="text-muted-foreground">stuck {r.eleven.stuck} times</span>
                  </td>
                  <td className={td}>
                    <span className="font-semibold">{r.mine.wait} to notice</span>
                    <br />
                    <span className="text-muted-foreground">stuck {r.mine.stuck} times</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {v.stop.rows.map((r) => (
          <Clips key={r.situation} title={r.situation} files={r.clips} />
        ))}
      </section>

      <section className="mt-20">
        <SectionTitle kicker="Test 2" title="A whole call of 6 sentences" />
        <p className="mb-6 text-muted-foreground">
          The caller says 6 sentences with pauses in between, with noise behind them the whole time. The right answer is 6 turns. Fewer means sentences were merged and the agent would reply late or not at all.
        </p>
        {v.calls.map((c) => (
          <div key={c.situation} className="mb-10">
            <h3 className="heading mb-3 text-lg">{c.situation}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className={th}>Call</th>
                    <th className={th}>ElevenLabs</th>
                    <th className={th}>My agent</th>
                  </tr>
                </thead>
                <tbody>
                  {c.files.map((f, i) => (
                    <tr key={f}>
                      <td className={`${td} min-w-[260px]`}>
                        <Clip file={f} label={`#${i + 1}`} />
                      </td>
                      <td className={td}>{c.eleven[i]} of 6</td>
                      <td className={`${td} font-semibold`}>{c.mine[i]} of 6</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-20">
        <SectionTitle kicker="Test 3" title="Only the background is talking" />
        <p className="mb-6 text-muted-foreground">
          The caller says nothing and someone else talks. A perfect agent would ignore it. This is the case that neither system solves yet.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className={th}>Situation</th>
                <th className={th}>ElevenLabs</th>
                <th className={th}>My agent</th>
              </tr>
            </thead>
            <tbody>
              {v.silent.rows.map((r) => (
                <tr key={r.situation}>
                  <td className={td}>{r.situation}</td>
                  <td className={td}>{r.eleven}</td>
                  <td className={td}>{r.mine}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-muted-foreground">{v.unsolved}</p>
        <Clips title="Background only" files={v.silent.clips} />
      </section>

      <section className="mt-20">
        <SectionTitle kicker="Verify" title="Check it yourself" />
        <ol className="list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Download the clips above, or{" "}
            <a href={ZIP} download className="text-foreground underline underline-offset-4">
              all of them as one zip
            </a>
            .
          </li>
          <li>Stream each clip to ElevenLabs realtime speech to text with the settings below.</li>
          <li>Count when it commits a turn, and compare with the tables on this page.</li>
        </ol>
        <div className="mt-6 rounded-xl border p-5">
          <p className="mb-3 text-sm font-medium">ElevenLabs settings used</p>
          <ul className="space-y-1 font-mono text-xs text-muted-foreground">
            {v.elevenSettings.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-20">
        <SectionTitle kicker="Credits" title="Where the voices come from" />
        <p className="mb-4 text-muted-foreground">
          All voices are real people from public datasets. The clips here are mixes made from them and are shared under the same licences.
        </p>
        <ul className="space-y-2 text-sm">
          {v.credits.map((c) => (
            <li key={c.name}>
              <a href={c.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                {c.name}
              </a>{" "}
              <span className="text-muted-foreground">· {c.licence}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
