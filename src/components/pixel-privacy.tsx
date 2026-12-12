import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { startMetaPixel } from "../lib/meta-pixel";
import { readChoice, onConsentChange, saveChoices } from "../lib/consent";

export function PixelPrivacy() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [disabled, setDisabled] = useState(false);
  useEffect(() => startMetaPixel(), [pathname]);
  useEffect(() => {
    const sync = () => setDisabled(readChoice("advertising") === "denied");
    sync();
    return onConsentChange(sync);
  }, []);
  return (
    <div className="bg-background px-4 py-4 text-center text-sm text-foreground">
      <Link to="/privacidade" className="underline">Privacidade</Link>
      <span aria-hidden="true"> · </span>
      <button type="button" className="underline" disabled={disabled} onClick={() => saveChoices({ advertising: "denied" })}>
        {disabled ? "Rastreamento publicitário desativado" : "Desativar rastreamento publicitário"}
      </button>
    </div>
  );
}