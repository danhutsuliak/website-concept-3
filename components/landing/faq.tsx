import { FAQ } from "@/lib/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/landing/container";

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-white/60">FAQ</p>
          <h2
            id="faq-title"
            className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
          >
            Clear answers, minimal ambiguity.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Everything below is concise by design. If you need deeper details, the
            product should surface them in-context—not behind a maze of support docs.
          </p>
        </div>

        <div className="mt-10">
          <Accordion type="single" collapsible className="grid gap-3 lg:grid-cols-2">
            {FAQ.map((item, idx) => (
              <AccordionItem key={item.q} value={`item-${idx}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}

