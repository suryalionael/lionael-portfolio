import Image from "next/image";
import { SplitHeading } from "@/components/split-heading";
import { testimonials } from "@/lib/testimonials";

// Renders only when real, approved entries exist in lib/testimonials.ts.
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section
      id="reference"
      aria-label="Reference"
      className="border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1120px] px-6 py-28 md:py-36">
        <p
          data-reveal
          data-scramble
          className="font-mono text-xs tracking-[0.18em] text-muted uppercase"
        >
          Reference
        </p>
        <SplitHeading
          className="mt-4 text-5xl font-medium tracking-[-0.03em] md:text-6xl"
          text="A word from QuickRN."
        />

        <div className="mt-14 space-y-20">
          {testimonials.map((t) => (
            <figure
              key={t.quote.slice(0, 32)}
              data-reveal
              className="grid gap-10 md:grid-cols-[240px_1fr] md:gap-14"
            >
              {t.image && (
                <div className="max-w-[240px] max-md:max-w-[200px]">
                  <div className="group overflow-hidden rounded-[10px] border border-white/[0.08] bg-ink-raised">
                    <Image
                      src={t.image.src}
                      alt={t.image.alt}
                      width={720}
                      height={720}
                      sizes="(min-width: 768px) 240px, 200px"
                      className="aspect-square w-full object-cover grayscale transition-[filter] duration-700 hover:grayscale-0"
                    />
                  </div>
                  <p className="mt-3 font-mono text-[11px] tracking-[0.12em] text-neutral-400 uppercase">
                    Photo:{" "}
                    {t.image.creditUrl ? (
                      <a
                        href={t.image.creditUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="u-link normal-case tracking-normal text-neutral-300 hover:text-paper"
                      >
                        {t.image.credit}
                      </a>
                    ) : (
                      t.image.credit
                    )}
                  </p>
                </div>
              )}

              <div>
                {t.summary && (
                  <>
                    {t.summaryLabel && (
                      <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                        {t.summaryLabel}
                      </p>
                    )}
                    <p className="mt-3 max-w-[40rem] text-lg leading-8 text-neutral-400">
                      {t.summary}
                    </p>
                  </>
                )}

                <blockquote className="mt-10 max-w-[40rem] border-l border-white/15 pl-6 text-2xl leading-snug font-medium tracking-tight text-paper md:text-[1.75rem]">
                  “{t.quote}”
                </blockquote>

                <figcaption className="mt-5 pl-6 text-sm text-neutral-400">
                  {t.url ? (
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="u-link font-medium text-paper"
                    >
                      {t.name}
                    </a>
                  ) : (
                    <span className="font-medium text-paper">{t.name}</span>
                  )}{" "}
                  — {t.role}, {t.org}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
