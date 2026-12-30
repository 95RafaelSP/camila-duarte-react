import { motion } from "framer-motion";
import { ArrowRight, Check, FileText } from "lucide-react";
import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { practiceAreas, type AreaId, type PracticeArea } from "./data";
import { MagneticButton, Reveal, SectionHeading } from "./shared";

export function PracticeAreas({ onRequest }: { onRequest: (area: AreaId) => void }) {
  const [selected, setSelected] = useState<PracticeArea | null>(null);

  return (
    <section id="atuacao" className="section-padding relative bg-background">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Áreas de atuação"
          title="Decisões de família, com orientação em cada etapa"
          description="Cada situação pede uma escuta atenta. Conheça os temas que podem ser organizados na primeira conversa."
        />

        <div className="mt-14 grid auto-rows-fr gap-5 md:grid-cols-2 lg:mt-20 lg:gap-6">
          {practiceAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <Reveal key={area.id} delay={index * 0.08} className="h-full">
                <motion.button
                  type="button"
                  onClick={() => setSelected(area)}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="group flex h-full min-h-[250px] w-full cursor-pointer flex-col rounded-[22px] border border-primary/10 bg-card p-7 text-left shadow-sm transition-colors duration-300 hover:border-bronze/60 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:p-9"
                >
                  <span className="flex items-start justify-between gap-5">
                    <span className="flex size-13 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="font-serif text-2xl text-bronze/70">0{index + 1}</span>
                  </span>
                  <span className="mt-8 block font-serif text-3xl leading-tight text-foreground">
                    {area.title}
                  </span>
                  <span className="mt-3 block max-w-md text-[15px] leading-7 text-muted-foreground">
                    {area.summary}
                  </span>
                  <span className="mt-auto flex items-center gap-2 pt-7 text-sm font-semibold text-primary transition-all duration-300 group-hover:gap-3 lg:opacity-75 lg:group-hover:opacity-100">
                    Ver detalhes
                    <ArrowRight className="size-4" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Sheet open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        {selected ? (
          <SheetContent
            side="right"
            className="w-full max-w-full overflow-y-auto border-l border-bronze/30 bg-background p-7 sm:max-w-[540px] sm:p-11"
          >
            <SheetHeader className="pr-8 text-left">
              <span className="mb-7 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <selected.icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze">
                Área de atuação
              </p>
              <SheetTitle className="font-serif text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
                {selected.title}
              </SheetTitle>
              <SheetDescription className="pt-3 text-base leading-7 text-muted-foreground">
                {selected.description}
              </SheetDescription>
            </SheetHeader>

            <div className="mt-10 rounded-[22px] border border-primary/10 bg-secondary p-6">
              <div className="flex items-center gap-3">
                <FileText className="size-5 text-bronze" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="font-semibold text-foreground">Documentos comuns no início</h3>
              </div>
              <ul className="mt-5 space-y-4">
                {selected.documents.map((document) => (
                  <li key={document} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border border-bronze/50 text-bronze">
                      <Check className="size-3" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    {document}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-7 text-sm leading-6 text-muted-foreground">
              A lista é apenas uma referência inicial. Os documentos necessários dependem do
              contexto de cada caso.
            </p>

            <MagneticButton
              className="mt-9 w-full"
              onClick={() => {
                const area = selected.id;
                setSelected(null);
                onRequest(area);
              }}
            >
              Conversar sobre este tema
            </MagneticButton>
          </SheetContent>
        ) : null}
      </Sheet>
    </section>
  );
}
