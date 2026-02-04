import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/landing/container";

const POSTS = [
  {
    title: "Designing controls that users actually trust",
    tag: "Product",
    excerpt:
      "Why “security” is a UX problem first—and how transparent controls reduce risk.",
  },
  {
    title: "Settlement speed vs. clarity: choosing both",
    tag: "Engineering",
    excerpt:
      "A practical view on instant confirmations, fallback paths, and predictable fees.",
  },
  {
    title: "From cards to ledgers: building honest statements",
    tag: "Ops",
    excerpt:
      "How structured receipts and exports remove the weekly reconciliation tax.",
  },
];

export function BlogTeaser() {
  return (
    <section id="blog" aria-labelledby="blog-title" className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-white/60">Blog</p>
            <h2
              id="blog-title"
              className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
            >
              Notes on building modern money rails.
            </h2>
          </div>
          <Button variant="secondary" asChild>
            <Link href="#" aria-label="Read the VoltPay blog (placeholder)">
              Read all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {POSTS.map((p, idx) => (
            <Card key={p.title} className="group rounded-3xl bg-white/5">
              <CardHeader>
                <Badge variant={idx % 2 === 0 ? "teal" : "purple"} className="w-fit">
                  {p.tag}
                </Badge>
                <CardTitle className="mt-4 text-white">{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-white/70">{p.excerpt}</p>
                <Link
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white"
                >
                  Read more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

