import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { editorialEase } from "./motion";

const navigation = [
  { label: "Atuação", href: "#atuacao" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Sobre", href: "#sobre" },
  { label: "Dúvidas", href: "#duvidas" },
  { label: "Contato", href: "#contato" },
];

export function Header({ onRequest }: { onRequest: () => void }) {
  const { scrollYProgress, scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 72));

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-bronze"
        style={{ scaleX: scrollYProgress }}
      />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 h-[72px] text-primary-foreground transition-all duration-500",
          scrolled ? "bg-primary/90 shadow-lg shadow-foreground/10 backdrop-blur-xl" : "bg-primary",
        )}
      >
        <div className="container-editorial grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-6">
          <a
            href="#inicio"
            className="flex min-w-0 items-center gap-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-bronze"
            aria-label="Camila Duarte — voltar ao início"
          >
            <span className="truncate text-sm font-medium tracking-[0.14em]">CAMILA DUARTE</span>
            {/* Divisor e subtítulo usam o mesmo breakpoint (xl) para evitar barra órfã entre 640px e 1279px */}
            <span className="hidden h-5 w-px shrink-0 bg-bronze/70 xl:block" aria-hidden="true" />
            <span className="hidden text-[11px] tracking-[0.13em] text-primary-foreground/75 xl:block">
              ADVOCACIA DE FAMÍLIA
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link relative py-2 text-[13px] font-medium text-primary-foreground/85 transition-colors hover:text-primary-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-bronze"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-primary-foreground/20 transition-colors hover:border-bronze focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-bronze lg:hidden"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-5" strokeWidth={1.6} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-primary px-6 pb-8 pt-6 text-primary-foreground"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.5, ease: editorialEase }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium tracking-[0.14em]">CAMILA DUARTE</span>
              <button
                type="button"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-primary-foreground/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-bronze"
                aria-label="Fechar menu"
                onClick={closeMenu}
              >
                <X className="size-5" strokeWidth={1.6} />
              </button>
            </div>
            <nav className="my-auto flex flex-col" aria-label="Navegação móvel">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-primary-foreground/15 py-5 font-serif text-4xl focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-bronze"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + index * 0.07, duration: 0.5, ease: editorialEase }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onRequest();
              }}
              className="flex min-h-13 cursor-pointer items-center justify-between rounded-full bg-background px-6 text-sm font-semibold text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-bronze"
            >
              Solicitar atendimento
              <ArrowRight className="size-5" strokeWidth={1.6} />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
