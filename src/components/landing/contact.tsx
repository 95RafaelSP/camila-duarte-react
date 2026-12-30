import { useState } from "react";

import conversationImage from "@/assets/camila-conversa.webp";
import documentsImage from "@/assets/camila-documentos.webp";
import lookImage from "@/assets/camila-olhar.webp";
import type { Modality } from "./data";
import { MagneticButton, ModeToggle, Reveal } from "./shared";

const panels = [
  { image: lookImage, alt: "Camila Duarte com olhar atento em seu escritório" },
  { image: documentsImage, alt: "Camila Duarte lendo documentos sobre a mesa" },
  { image: conversationImage, alt: "Camila Duarte em uma conversa serena" },
];

export function Contact({ onRequest }: { onRequest: (mode: Modality) => void }) {
  const [mode, setMode] = useState<Modality>("presencial");

  return (
    <>
      <section
        id="contato"
        className="relative overflow-hidden bg-primary pb-20 pt-28 text-primary-foreground sm:pb-24 sm:pt-36"
      >
        <svg
          className="absolute inset-x-0 top-0 h-20 w-full text-card"
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0H1440V26C1210 88 1000 20 734 56C460 94 216 102 0 44V0Z"
            fill="currentColor"
          />
        </svg>
        <div className="container-editorial relative">
          <Reveal>
            <div className="paper-shadow mx-auto max-w-4xl rounded-[28px] bg-background p-7 text-center text-foreground sm:p-12 lg:p-16">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-text">
                Primeiro contato
              </p>
              <h2 className="text-balance font-serif text-4xl leading-[1.1] tracking-[-0.025em] sm:text-5xl">
                Vamos conversar sobre o seu caso?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground">
                Solicite um horário e conte brevemente o que precisa organizar.
              </p>
              <div className="mt-9 flex justify-center">
                <ModeToggle value={mode} onChange={setMode} />
              </div>
              <div className="mt-8 flex justify-center">
                <MagneticButton onClick={() => onRequest(mode)}>
                  Solicitar atendimento
                </MagneticButton>
              </div>
              <p className="mt-5 text-xs text-muted-foreground">
                Interação demonstrativa · nenhum dado será enviado.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div
        className="grid bg-primary-deep sm:grid-cols-3"
        aria-label="Cenas editoriais de Camila Duarte"
      >
        {panels.map((panel) => (
          <div
            key={panel.alt}
            className="group aspect-[4/3] overflow-hidden sm:aspect-square lg:aspect-[4/3]"
          >
            <img
              src={panel.image}
              alt={panel.alt}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-110"
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>

      <footer className="bg-primary-deep pb-24 pt-8 text-primary-foreground md:py-8">
        <div className="container-editorial flex flex-col gap-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className="tracking-[0.1em]">
            <strong className="font-semibold">CAMILA DUARTE</strong>
            <span className="mx-2 text-bronze" aria-hidden="true">
              |
            </span>
            <span className="text-primary-foreground/70">Advocacia de Família e Sucessões</span>
          </p>
          <p className="text-primary-foreground/60">Projeto demonstrativo para portfólio</p>
        </div>
      </footer>
    </>
  );
}
