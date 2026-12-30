import { BrazilMap } from "./brazil-map";
import type { Modality } from "./data";
import { MagneticButton, Reveal } from "./shared";

export function Coverage({ onRequest }: { onRequest: (mode: Modality) => void }) {
  return (
    <section className="section-padding bg-background">
      <div className="container-editorial grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6" direction="left">
          <BrazilMap />
        </Reveal>
        <Reveal className="lg:col-span-6" direction="right">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-text">
            Abrangência
          </p>
          <h2 className="text-balance font-serif text-4xl leading-[1.12] tracking-[-0.025em] text-foreground sm:text-5xl">
            Curitiba e todo o Brasil
          </h2>
          <p className="mt-6 max-w-lg text-base leading-8 text-muted-foreground">
            Atendimento presencial em Curitiba. Na consulta on-line, conversamos por vídeo e
            combinamos como enviar os documentos.
          </p>
          <div className="mt-8 flex flex-col gap-4 border-l border-bronze/50 pl-5 text-sm leading-6 text-muted-foreground">
            <p>
              <strong className="font-semibold text-foreground">Presencial:</strong> encontro
              combinado em Curitiba.
            </p>
            <p>
              <strong className="font-semibold text-foreground">On-line:</strong> orientação por
              vídeo, com instruções para os documentos.
            </p>
          </div>
          <MagneticButton className="mt-9" onClick={() => onRequest("online")}>
            Consultar horários
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
