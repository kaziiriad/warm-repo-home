import { ArrowUpRight, BookOpen, MessagesSquare, Youtube } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/section-heading";
import AnimatedSection from "@/components/animated-section";
import { writing, community } from "@/content/writing";

const Writing = () => (
  <section
    id="writing"
    aria-labelledby="writing-heading"
    className="py-24"
  >
    <div className="section-container">
      <SectionHeading
        id="writing-heading"
        eyebrow="$ ls ./content"
        title="Writing &"
        highlight="community."
        description="Articles, videos, and conversations — wherever I share what I'm learning."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5 max-w-5xl mx-auto">
        <AnimatedSection>
          <Card className="border-border bg-card h-full shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="h-4 w-4 text-primary" aria-hidden />
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  articles
                </p>
              </div>
              <ul className="space-y-4">
                {writing.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-md border border-border bg-background/40 p-4 transition-colors hover:border-primary/50"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                          {item.title}
                        </p>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                          aria-hidden
                        />
                      </div>
                      {item.blurb ? (
                        <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                          {item.blurb}
                        </p>
                      ) : null}
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {item.publication}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <Card className="border-border bg-card h-full shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <MessagesSquare className="h-4 w-4 text-primary" aria-hidden />
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  community
                </p>
              </div>
              <ul className="space-y-4">
                {community.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 rounded-md p-2 -m-2 hover:bg-background/40 transition-colors"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-primary/5 text-primary">
                        <Youtube className="h-4 w-4" aria-hidden />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                          {item.label}
                        </p>
                        <p className="text-xs text-muted-foreground">{item.detail}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default Writing;