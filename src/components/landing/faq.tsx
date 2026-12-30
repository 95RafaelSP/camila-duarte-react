import { CircleHelp } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "./data";
import { Reveal } from "./shared";

export function Faq() {
  return (
    <section
      id="duvidas"
      className="section-padding relative overflow-x-clip bg-card pt-24 sm:pt-32"
    >
      <svg
        className="absolute inset-x-0 top-0 h-16 w-full text-background"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0H1440V28C1190 72 1004 16 760 40C472 68 244 90 0 36V0Z" fill="currentColor" />
      </svg>
      <div className="container-editorial relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-text">
            Antes da conversa
          </p>
          <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.025em] text-foreground sm:text-5xl">
            Perguntas frequentes
          </h2>
          <p className="mt-5 max-w-sm text-base leading-7 text-muted-foreground">
            Algumas respostas para você chegar à primeira conversa com mais clareza.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-8" direction="right">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${index}`}
                className="rounded-[22px] border border-primary/10 bg-secondary px-5 transition-colors data-[state=open]:border-bronze/60 sm:px-7"
              >
                <AccordionTrigger className="py-5 text-left font-serif text-xl leading-snug text-foreground hover:no-underline sm:py-6 sm:text-2xl [&>svg]:text-bronze">
                  <span className="flex min-w-0 items-center gap-4 pr-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <CircleHelp className="size-4" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span>{faq.question}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-0 pr-2 text-[15px] leading-7 text-muted-foreground sm:pl-14 sm:pr-8">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
