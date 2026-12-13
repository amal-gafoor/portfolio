import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { GithubIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[1100px] px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <SectionTitle kicker="Projects" title="Things that run in production" />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.06}>
            <Card className="h-full gap-4">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <p className="pt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{p.tag}</p>
                  <div className="flex gap-1.5">
                    {p.code && (
                      <Button asChild variant="outline" size="icon-sm">
                        <a href={p.code} target="_blank" rel="noreferrer" aria-label={`${p.title} code`}>
                          <GithubIcon size={15} />
                        </a>
                      </Button>
                    )}
                    {p.page && (
                      <Button asChild size="icon-sm">
                        <Link href={p.page} aria-label={`${p.title} results`}>
                          <ArrowRight size={15} />
                        </Link>
                      </Button>
                    )}
                    {p.live && (
                      <Button asChild size="icon-sm">
                        <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live`}>
                          <ArrowUpRight size={15} />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
                <CardTitle className="text-xl leading-tight tracking-tight">
                  {p.page ? (
                    <Link href={p.page} className="hover:underline">
                      {p.title}
                    </Link>
                  ) : (
                    p.title
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="leading-relaxed">{p.blurb}</CardDescription>
              </CardContent>
              {p.page && (
                <CardContent className="pt-0">
                  <Link href={p.page} className="text-sm font-medium underline underline-offset-4">
                    See results and listen to the audio
                  </Link>
                </CardContent>
              )}
              <CardFooter className="flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <Badge key={s} variant="secondary">
                    {s}
                  </Badge>
                ))}
              </CardFooter>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
