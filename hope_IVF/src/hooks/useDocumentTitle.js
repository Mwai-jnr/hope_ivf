import { useEffect } from "react";

const SITE = "Hope IVF Centre";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — Fertility & IVF Clinic in Parklands, Nairobi`;
  }, [title]);
}
