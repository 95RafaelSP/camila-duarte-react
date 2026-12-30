import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { useRef } from "react";

import heroImage from "@/assets/camila-hero.webp";
import aboutImage from "@/assets/camila-sobre.webp";
import { Reveal } from "./shared";

const indicators = ["Atendimento direto", "Escuta qualificada", "Visão estratégica"];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const mainY = useTransform(scrollYProgress, [0, 1], [24, -20]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [-18, 30]);

  return (
    <section id="sobre" ref={sectionRef} className="section-padding overflow-x-clip bg-background">
      <div className="container-editorial grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-text">
              Sobre a advogada
            </p>
            <h2 className="font-serif text-5xl leading-none tracking-[-0.03em] text-foreground sm:text-6xl">
              Camila Duarte
            </h2>
            <p className="mt-4 text-sm font-medium uppercase tracking-[0.12em] text-muted-foreground">
              Advogada de família e sucessões
            </p>
            <p className="mt-2 text-xs text-muted-foreground/80">OAB/PR 00.000 (exemplo)</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-lg text-base leading-8 text-muted-foreground">
              Atuo em Direito de Família e Sucessões. No primeiro atendimento, ouço o que aconteceu,
              identifico os documentos relevantes e explico as opções para o seu caso.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 grid grid-cols-1 border-y border-primary/10 sm:grid-cols-3">
              {indicators.map((indicator, index) => (
                <div
                  key={indicator}
                  className="flex items-center gap-3 border-b border-primary/10 py-4 last:border-b-0 sm:block sm:border-b-0 sm:border-r sm:px-4 sm:first:pl-0 sm:last:border-r-0"
                >
                  <span className="font-serif text-xl text-bronze">0{index + 1}</span>
                  <p className="mt-1 text-xs font-medium leading-5 text-foreground">{indicator}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" direction="right">
          <div className="relative mx-auto h-[440px] max-w-[650px] sm:h-[640px]">
            <motion.div
              className="absolute left-0 top-0 h-[390px] w-[82%] overflow-hidden rounded-[28px] bg-secondary sm:h-[590px]"
              style={reducedMotion ? {} : { y: mainY }}
            >
              <img
                src={aboutImage}
                alt="Camila Duarte junto à estante de livros de seu escritório"
                className="h-full w-full object-cover object-[50%_30%]"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
            <motion.div
              className="absolute bottom-0 right-0 aspect-[3/4] w-[42%] overflow-hidden rounded-[24px] border-[6px] border-background bg-secondary shadow-xl shadow-primary/15 sm:aspect-auto sm:h-[340px] sm:w-[43%] sm:border-[7px]"
              style={reducedMotion ? {} : { y: secondaryY }}
            >
              <img
                src={heroImage}
                alt="Retrato editorial de Camila Duarte em preto e branco"
                className="h-full w-full object-cover object-[50%_24%] grayscale"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
            <motion.div
              className="absolute bottom-6 left-4 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-bronze/30 bg-background px-4 py-2.5 text-xs font-semibold text-primary shadow-lg shadow-primary/10 sm:bottom-10 sm:left-[32%] sm:px-5 sm:py-3"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.6 }}
            >
              <MapPin className="size-4 text-bronze" strokeWidth={1.6} aria-hidden="true" />
              Atendimento em Curitiba
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
