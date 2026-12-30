import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useId, type MouseEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { Modality } from "./data";
import { editorialEase } from "./motion";

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const reducedMotion = useReducedMotion();
  const offset = direction === "up" ? { y: 24 } : { x: direction === "left" ? -24 : 24 };

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: editorialEase }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-text">
        {eyebrow}
      </p>
      <h2 className="text-balance font-serif text-4xl leading-[1.12] tracking-[-0.025em] text-foreground sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex aspect-square items-center justify-center rounded-full border border-bronze/60 font-serif text-bronze",
        className,
      )}
    >
      <span className="-translate-x-1 text-[0.42em] tracking-[-0.16em]">C</span>
      <span className="-ml-[0.08em] translate-x-1 text-[0.42em] tracking-[-0.16em]">D</span>
    </div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "light" | "outline";
  showArrow?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className,
  onClick,
  type = "button",
  variant = "primary",
  showArrow = true,
  ariaLabel,
}: MagneticButtonProps) {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.35 });

  function handleMove(event: MouseEvent<HTMLButtonElement>) {
    if (reducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.08);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.12);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reducedMotion ? {} : { x: springX, y: springY }}
      whileTap={reducedMotion ? { scale: 1 } : { scale: 0.98 }}
      className={cn(
        "group inline-flex min-h-12 cursor-pointer items-center justify-center gap-4 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        variant === "primary" && "bg-primary text-primary-foreground hover:bg-primary-hover",
        variant === "light" && "bg-background text-foreground hover:bg-secondary",
        variant === "outline" &&
          "border border-primary/25 bg-transparent text-primary hover:border-bronze",
        className,
      )}
    >
      <span>{children}</span>
      {showArrow ? (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-background text-primary transition-transform duration-300 group-hover:translate-x-1">
          <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
        </span>
      ) : null}
    </motion.button>
  );
}

export function ModeToggle({
  value,
  onChange,
  className,
}: {
  value: Modality;
  onChange: (value: Modality) => void;
  className?: string;
}) {
  const id = useId();
  const options: { value: Modality; label: string }[] = [
    { value: "presencial", label: "Presencial em Curitiba" },
    { value: "online", label: "Atendimento on-line" },
  ];

  return (
    <div
      className={cn(
        "inline-flex w-full flex-col rounded-[26px] border border-primary/10 bg-secondary p-1.5 sm:w-auto sm:flex-row sm:rounded-full",
        className,
      )}
      role="group"
      aria-label="Modalidade de atendimento"
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative min-h-11 flex-1 cursor-pointer rounded-full px-5 py-3 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active ? (
              <motion.span
                layoutId={`mode-${id}`}
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
              />
            ) : null}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
