import { motion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { practiceAreas, type AreaId, type Modality } from "./data";
import { MagneticButton, ModeToggle } from "./shared";

export function RequestDialog({
  open,
  onOpenChange,
  initialMode,
  initialArea,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialMode: Modality;
  initialArea: AreaId | "";
}) {
  const [mode, setMode] = useState<Modality>(initialMode);
  const [area, setArea] = useState<AreaId | "">(initialArea);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setArea(initialArea);
    setSubmitted(false);
    setFormError("");
  }, [open, initialMode, initialArea]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!area) {
      setFormError("Selecione uma área de interesse para continuar.");
      return;
    }
    setFormError("");
    setSubmitted(true);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="z-[65] max-h-[92svh] overflow-y-auto rounded-[28px] border-bronze/30 bg-background p-6 sm:max-w-2xl sm:p-10">
        <DialogHeader className="text-left">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-bronze">
            Solicitação de atendimento
          </p>
          <DialogTitle className="font-serif text-3xl leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
            {submitted
              ? "Solicitação registrada nesta demonstração"
              : "Conte um pouco sobre o que você precisa"}
          </DialogTitle>
          <DialogDescription className="text-sm leading-6 text-muted-foreground">
            {submitted
              ? "Nenhum dado foi enviado ou armazenado. Esta confirmação é apenas visual, para demonstrar a experiência do portfólio."
              : "Preencha os campos abaixo. Esta é uma interação demonstrativa, sem envio real de informações."}
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <motion.div
            className="flex flex-col items-center rounded-[24px] border border-bronze/30 bg-secondary px-6 py-10 text-center"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
          >
            <motion.svg
              viewBox="0 0 80 80"
              className="size-20 text-primary"
              fill="none"
              aria-hidden="true"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              <circle cx="40" cy="40" r="36" stroke="var(--bronze)" strokeWidth="1.5" />
              <motion.path
                d="M24 41.5 35 52 57 29"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.15 }}
              />
            </motion.svg>
            <h3 className="mt-6 font-serif text-3xl text-foreground">Obrigada pelo contato.</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
              Em um site publicado, este seria o retorno após o envio. Aqui, você pode fechar e
              continuar explorando a página.
            </p>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="mt-7 min-h-12 cursor-pointer rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              Voltar ao site
            </button>
          </motion.div>
        ) : (
          <form className="mt-3 space-y-5" onSubmit={handleSubmit} data-testid="request-form">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="request-name" className="text-sm font-medium text-foreground">
                  Nome
                </label>
                <Input
                  id="request-name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Como podemos chamar você?"
                  className="h-12 rounded-full border-primary/15 bg-secondary/60 px-4"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="request-contact" className="text-sm font-medium text-foreground">
                  E-mail ou WhatsApp
                </label>
                <Input
                  id="request-contact"
                  name="contact"
                  autoComplete="email"
                  required
                  placeholder="Seu melhor contato"
                  className="h-12 rounded-full border-primary/15 bg-secondary/60 px-4"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="request-area" className="text-sm font-medium text-foreground">
                Área de interesse
              </label>
              <Select value={area} onValueChange={(value) => setArea(value as AreaId)}>
                <SelectTrigger
                  id="request-area"
                  aria-label="Área de interesse"
                  className="h-12 w-full rounded-full border-primary/15 bg-secondary/60 px-4"
                >
                  <SelectValue placeholder="Selecione um tema" />
                </SelectTrigger>
                <SelectContent className="z-[80] rounded-2xl border-bronze/30 bg-popover">
                  {practiceAreas.map((item) => (
                    <SelectItem key={item.id} value={item.id} className="rounded-xl py-3">
                      {item.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formError ? (
                <p className="text-sm text-destructive" role="alert">
                  {formError}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <span className="text-sm font-medium text-foreground">Modalidade</span>
              <ModeToggle value={mode} onChange={setMode} className="w-full" />
            </div>

            <div className="space-y-2">
              <label htmlFor="request-summary" className="text-sm font-medium text-foreground">
                Breve resumo <span className="font-normal text-muted-foreground">(opcional)</span>
              </label>
              <Textarea
                id="request-summary"
                name="summary"
                placeholder="Se quiser, conte em poucas linhas o que aconteceu."
                className="min-h-28 rounded-[20px] border-primary/15 bg-secondary/60 px-4 py-3"
              />
            </div>

            <div className="flex items-start gap-3 rounded-2xl bg-secondary/70 p-4 text-xs leading-5 text-muted-foreground">
              <ShieldCheck
                className="mt-0.5 size-4 shrink-0 text-bronze"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <p>
                Demonstração de portfólio: as informações não são enviadas, salvas ou
                compartilhadas.
              </p>
            </div>

            <MagneticButton type="submit" className="w-full">
              Enviar solicitação de demonstração
            </MagneticButton>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
