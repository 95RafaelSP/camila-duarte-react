import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { cn } from "@/lib/utils";
import { attendanceSteps } from "./data";
import { Reveal, SectionHeading } from "./shared";

// Posições verticais exatamente nos pontos de cruzamento central (x=400) do path SVG (viewBox 800x1320)
const ribbonPath =
  "M400 80 C220 180 220 260 400 360 C580 460 580 560 400 660 C220 760 220 860 400 960 C580 1060 580 1140 400 1240";
const positions = [6.06, 27.27, 50, 72.73, 93.94];

export function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.65"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="atendimento"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-secondary"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow="O percurso"
          title="Como funciona o atendimento"
          description="Cinco passos, da primeira conversa ao encaminhamento do caso."
        />

        {/* Fita sinuosa exibida a partir de lg (1024px) para não ultrapassar o container em tablet (768px) */}
        <div className="relative mx-auto mt-16 hidden max-w-5xl lg:mt-20 lg:block lg:h-[1320px]">
          <svg
            className="pointer-events-none absolute inset-y-0 left-1/2 h-full w-auto -translate-x-1/2"
            viewBox="0 0 800 1320"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ribbon-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--background)" />
                <stop offset="0.5" stopColor="var(--card)" />
                <stop offset="1" stopColor="var(--background)" />
              </linearGradient>
              <filter id="ribbon-shadow" x="-30%" y="-20%" width="160%" height="150%">
                <feDropShadow
                  dx="0"
                  dy="16"
                  stdDeviation="14"
                  floodColor="var(--primary)"
                  floodOpacity="0.1"
                />
              </filter>
            </defs>
            <path
              d={ribbonPath}
              stroke="url(#ribbon-gradient)"
              strokeWidth="72"
              strokeLinecap="round"
              filter="url(#ribbon-shadow)"
            />
            <path
              d={ribbonPath}
              stroke="var(--bronze)"
              strokeOpacity="0.2"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <motion.path
              d={ribbonPath}
              stroke="var(--bronze)"
              strokeOpacity="0.48"
              strokeWidth="4"
              strokeLinecap="round"
              style={{ pathLength: reducedMotion ? 1 : pathLength }}
            />
          </svg>

          {attendanceSteps.map((step, index) => {
            const Icon = step.icon;
            const left = index % 2 === 0;
            return (
              <div
                key={step.number}
                className="absolute left-1/2 grid w-full -translate-x-1/2 -translate-y-1/2 grid-cols-[1fr_112px_1fr] items-center lg:grid-cols-[1fr_130px_1fr]"
                style={{ top: `${positions[index] ?? 0}%` }}
              >
                <motion.div
                  className={cn(
                    "row-start-1",
                    left ? "col-start-1 pr-4 text-right" : "col-start-3 pl-4 text-left",
                  )}
                  initial={reducedMotion ? false : { opacity: 0, x: left ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                >
                  <div
                    className={cn(
                      "inline-flex max-w-sm flex-col",
                      left ? "items-end" : "items-start",
                    )}
                  >
                    <span className="mb-4 flex size-12 items-center justify-center rounded-full border border-bronze/35 bg-background text-primary shadow-sm">
                      <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="font-serif text-3xl text-foreground">{step.title}</h3>
                    <p className="mt-2 text-[15px] leading-7 text-muted-foreground">{step.text}</p>
                  </div>
                </motion.div>

                <motion.span
                  className="z-10 col-start-2 row-start-1 mx-auto flex size-16 items-center justify-center rounded-full border-4 border-secondary bg-primary font-serif text-2xl text-primary-foreground shadow-lg shadow-primary/15"
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.75 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.55, delay: 0.05 }}
                >
                  {step.number}
                </motion.span>
              </div>
            );
          })}
        </div>

        <div className="relative mt-12 lg:hidden">
          <span className="absolute bottom-5 left-6 top-5 w-px bg-bronze/35" aria-hidden="true" />
          <div className="space-y-8">
            {attendanceSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 0.05}>
                  <div className="relative grid grid-cols-[48px_minmax(0,1fr)] gap-5">
                    <span className="z-10 flex size-12 items-center justify-center rounded-full border-4 border-secondary bg-primary font-serif text-lg text-primary-foreground">
                      {step.number}
                    </span>
                    <div className="pt-1">
                      <Icon
                        className="mb-3 size-5 text-bronze"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <h3 className="font-serif text-2xl text-foreground">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
