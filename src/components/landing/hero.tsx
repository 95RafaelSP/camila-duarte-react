import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { MapPin, Video } from "lucide-react";
import type { PointerEvent } from "react";

import heroImage from "@/assets/camila-hero.webp";
import { MagneticButton, Monogram } from "./shared";
import { editorialEase } from "./motion";

export function Hero({ onRequest }: { onRequest: () => void }) {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const monogramY = useTransform(scrollY, [0, 700], [0, 80]);
  const pointerX = useMotionValue(0);
  const monogramX = useSpring(pointerX, { stiffness: 90, damping: 20 });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 18);
  }

  const reveal = {
    hidden: { y: "110%" },
    visible: (index: number) => ({
      y: 0,
      transition: { duration: 0.85, delay: 0.12 + index * 0.12, ease: editorialEase },
    }),
  };

  return (
    <section
      id="inicio"
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-background pt-24 lg:pt-24"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => pointerX.set(0)}
    >
      <div className="container-editorial grid w-full items-center gap-10 pb-12 lg:grid-cols-12 lg:gap-8 lg:pb-0">
        <div className="relative z-10 lg:col-span-5 lg:pb-10">
          <motion.p
            className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-text"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: editorialEase }}
          >
            <span className="h-px w-9 bg-bronze" aria-hidden="true" />
            Advocacia de família e sucessões
          </motion.p>

          <h1 className="font-serif text-[clamp(2.2rem,8.5vw,4.35rem)] leading-[1.02] tracking-[-0.035em] text-foreground">
            {["Direito de família", "e sucessões"].map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  custom={index}
                  variants={reveal}
                  initial={reducedMotion ? false : "hidden"}
                  animate="visible"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-7 max-w-md text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease: editorialEase }}
          >
            Orientação jurídica para organizar decisões sobre divórcio, guarda, partilha e
            inventário.
          </motion.p>

          <motion.div
            className="mt-8"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58, ease: editorialEase }}
          >
            <MagneticButton onClick={onRequest}>Solicitar atendimento</MagneticButton>
          </motion.div>

          <motion.div
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <span className="flex items-center gap-2">
              <MapPin className="size-4 text-bronze" strokeWidth={1.6} aria-hidden="true" />
              Curitiba
            </span>
            <span className="h-3 w-px bg-primary/20" aria-hidden="true" />
            <span className="flex items-center gap-2">
              <Video className="size-4 text-bronze" strokeWidth={1.6} aria-hidden="true" />
              Atendimento on-line
            </span>
          </motion.div>
        </div>

        <div className="relative min-h-[380px] sm:min-h-[560px] lg:col-span-7 lg:min-h-[690px]">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-8%] top-[-4%] z-0 w-[44%] max-w-[300px] opacity-40 sm:left-[-12%] lg:left-[-16%] lg:top-[-4%] lg:w-[48%] lg:opacity-50"
            style={reducedMotion ? {} : { y: monogramY, x: monogramX }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 0.45, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: editorialEase }}
          >
            <Monogram className="w-full text-[12rem] lg:text-[15rem]" />
          </motion.div>

          <motion.div
            className="organic-hero paper-shadow relative z-10 ml-auto h-[380px] w-full overflow-hidden bg-secondary sm:h-[560px] lg:h-[690px] lg:w-[94%]"
            initial={reducedMotion ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.18, ease: editorialEase }}
          >
            <img
              src={heroImage}
              alt="Camila Duarte em seu escritório, com blazer verde-floresta"
              className="h-full w-full object-cover object-[50%_24%]"
              fetchPriority="high"
              decoding="async"
            />
          </motion.div>

          <motion.div
            className="absolute bottom-5 right-0 z-20 hidden items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground lg:flex"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            <span className="h-px w-12 bg-bronze" aria-hidden="true" />
            Curitiba · Paraná
          </motion.div>
        </div>
      </div>
    </section>
  );
}
