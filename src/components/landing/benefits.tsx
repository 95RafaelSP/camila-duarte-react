import attendanceImage from "@/assets/camila-atendimento.webp";
import { attendanceBenefits } from "./data";
import { Reveal } from "./shared";

export function Benefits() {
  return (
    <section className="section-padding overflow-hidden bg-background">
      <div className="container-editorial grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-6" direction="left">
          <div className="benefit-photo relative h-[520px] overflow-hidden bg-secondary sm:h-[650px]">
            <img
              src={attendanceImage}
              alt="Camila Duarte em uma conversa atenta durante o atendimento"
              className="h-full w-full object-cover object-[50%_35%]"
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>
        <div className="lg:col-span-6">
          <Reveal>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-bronze-text">
              Com clareza e cuidado
            </p>
            <h2 className="text-balance font-serif text-4xl leading-[1.12] tracking-[-0.025em] text-foreground sm:text-5xl">
              O que você encontra no atendimento
            </h2>
          </Reveal>
          <div className="mt-10">
            {attendanceBenefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Reveal key={benefit.title} delay={0.08 + index * 0.08}>
                  <div className="grid grid-cols-[52px_minmax(0,1fr)] gap-5 border-t border-primary/15 py-7 last:border-b">
                    <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl text-foreground">{benefit.title}</h3>
                      <p className="mt-2 max-w-md text-[15px] leading-7 text-muted-foreground">
                        {benefit.text}
                      </p>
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
