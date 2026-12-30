import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { About } from "./about";
import { Benefits } from "./benefits";
import { Contact } from "./contact";
import { Coverage } from "./coverage";
import type { AreaId, Modality } from "./data";
import { Faq } from "./faq";
import { Header } from "./header";
import { Hero } from "./hero";
import { editorialEase } from "./motion";
import { PracticeAreas } from "./practice-areas";
import { RequestDialog } from "./request-dialog";
import { Reviews } from "./reviews";
import { Timeline } from "./timeline";

export function LandingPage() {
  const [request, setRequest] = useState<{ open: boolean; mode: Modality; area: AreaId | "" }>({
    open: false,
    mode: "presencial",
    area: "",
  });
  const [showMobileCta, setShowMobileCta] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => setShowMobileCta(value > 520));

  function openRequest(mode: Modality = "presencial", area: AreaId | "" = "") {
    setRequest({ open: true, mode, area });
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header onRequest={() => openRequest()} />
      <main>
        <Hero onRequest={() => openRequest()} />
        <PracticeAreas onRequest={(area) => openRequest("presencial", area)} />
        <Timeline />
        <Reviews />
        <About />
        <Coverage onRequest={(mode) => openRequest(mode)} />
        <Benefits />
        <Faq />
        <Contact onRequest={(mode) => openRequest(mode)} />
      </main>

      {/* Barra fixa mobile discreta — aparece após o Hero para evitar retorno ao topo */}
      <AnimatePresence>
        {showMobileCta && !request.open ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: editorialEase }}
            className="fixed inset-x-0 bottom-0 z-30 border-t border-primary/10 bg-background/85 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-lg md:hidden"
          >
            <button
              type="button"
              onClick={() => openRequest()}
              className="flex min-h-12 w-full cursor-pointer items-center justify-between rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-colors hover:bg-primary-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Solicitar atendimento</span>
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-background text-primary">
                <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <RequestDialog
        open={request.open}
        initialMode={request.mode}
        initialArea={request.area}
        onOpenChange={(open) => setRequest((previous) => ({ ...previous, open }))}
      />
    </div>
  );
}
