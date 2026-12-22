"use client";

import { useCallback, useEffect, useState } from "react";
import { ContactTeamModal } from "@/components/contact-team-modal";
import { CONTACT_HREF } from "@/lib/constants";

// Un solo modal para toda la página: cualquier enlace a CONTACT_HREF lo abre.
export function ContactHost() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => setOpen(window.location.hash === CONTACT_HREF);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const close = useCallback(() => {
    if (window.location.hash === CONTACT_HREF) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    setOpen(false);
  }, []);

  return <ContactTeamModal open={open} onClose={close} />;
}
