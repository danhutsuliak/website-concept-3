import { AS_SEEN_IN } from "@/lib/data";
import { Container } from "@/components/landing/container";

export function AsSeenIn() {
  return (
    <section aria-label="As seen in" className="border-y border-white/10">
      <Container className="py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm font-semibold text-white/70">As seen in</p>
          <ul className="flex flex-wrap items-center gap-3">
            {AS_SEEN_IN.map((l) => (
              <li key={l.name}>
                <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold tracking-wide text-white/75 backdrop-blur-sm">
                  {l.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

