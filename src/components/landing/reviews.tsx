import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Star } from "lucide-react";
import { useRef } from "react";

import { Monogram, Reveal } from "./shared";

const reviews = [
  {
    quote: "Entendi quais documentos levar para a consulta.",
    name: "Mariana C.",
    initials: "MC",
    rotate: -2,
  },
  {
    quote: "A primeira conversa me ajudou a organizar as dúvidas.",
    name: "André P.",
    initials: "AP",
    rotate: 1.5,
  },
];

export function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const firstY = useTransform(scrollYProgress, [0, 1], [34, -28]);
  const secondY = useTransform(scrollYProgress, [0, 1], [-12, 36]);

  return (
    <section
      ref={sectionRef}
      className="section-padding relative overflow-x-clip bg-secondary pt-24 sm:pt-32"
    >
      <svg
        className="absolute inset-x-0 top-0 h-16 w-full text-background"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0H1440V24C1180 86 880 6 614 44C364 80 164 82 0 38V0Z" fill="currentColor" />
      </svg>
      <div className="container-editorial relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-text">
              Experiência de atendimento
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-[-0.025em] text-foreground sm:text-5xl">
              Avaliações no Google
            </h2>
            <p className="mt-5 max-w-sm text-base leading-7 text-muted-foreground">
              Demonstração ilustrativa de layout.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex size-10 items-center justify-center rounded-full border border-bronze/35 bg-background font-serif text-xl text-primary">
                G
              </span>
              <span>Google · conteúdo demonstrativo</span>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:gap-7">
            {reviews.map((review, index) => (
              <motion.div
                key={review.name}
                style={reducedMotion ? {} : { y: index === 0 ? firstY : secondY }}
                className={index === 1 ? "sm:mt-12" : ""}
              >
                <motion.article
                  initial={reducedMotion ? false : { opacity: 0, rotate: review.rotate, y: 24 }}
                  whileInView={{ opacity: 1, y: 0, rotate: review.rotate }}
                  whileHover={{ rotate: 0, y: -8 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55 }}
                  className="paper-shadow rounded-[24px] border border-bronze/20 bg-background p-7 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full border border-bronze/30 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      Avaliação ilustrativa
                    </span>
                    <span className="font-serif text-xl text-bronze">G</span>
                  </div>
                  <div className="mt-7 flex gap-1 text-bronze" aria-label="Cinco estrelas">
                    {Array.from({ length: 5 }, (_, star) => (
                      <Star
                        key={star}
                        className="size-4 fill-current"
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-5 font-serif text-2xl leading-snug text-foreground">
                    “{review.quote}”
                  </blockquote>
                  <div className="mt-8 flex items-center gap-3 border-t border-primary/10 pt-5">
                    <span className="flex size-10 items-center justify-center rounded-full bg-primary font-serif text-sm text-primary-foreground">
                      {review.initials}
                    </span>
                    <span className="text-sm font-medium text-foreground">{review.name}</span>
                  </div>
                </motion.article>
              </motion.div>
            ))}
          </div>
        </div>
        <Monogram className="mt-16 w-24 text-8xl opacity-45 lg:-mb-20 lg:mt-8 lg:w-32" />
      </div>
    </section>
  );
}
