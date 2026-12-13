import { skills } from "@/content/site";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1100px] px-6 py-20 md:px-12 md:py-28">
      <Reveal>
        <SectionTitle kicker="Stack" title="What I work with" />
      </Reveal>
      <Reveal delay={0.05}>
        <Card>
          <CardContent className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <Badge key={s} variant="secondary" className="px-3 py-1 text-sm">
                {s}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </Reveal>
    </section>
  );
}
