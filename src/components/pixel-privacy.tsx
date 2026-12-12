import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { startMetaPixel } from "../lib/meta-pixel";
import { readChoice, needsAnswer, onConsentChange, saveChoices, type Choice } from "../lib/consent";

export function PixelPrivacy() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [gpc, setGpc] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const onPolicy = pathname === "/privacidade";
  useEffect(() => startMetaPixel(), [pathname]);
  useEffect(() => {
    let active = true;
    const sync = async () => {
      setAnalytics(readChoice("analytics") === "granted");
      setAdvertising(readChoice("advertising") === "granted");
      setGpc((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
      if (await needsAnswer(["analytics", "advertising"])) {
        if (active) setOpen(true);
      }
    };
    void sync();
    const unsubscribe = onConsentChange(() => { void sync(); });
    return () => { active = false; unsubscribe(); };
  }, []);
  useEffect(() => {
    const panel = dialog.current;
    if (!open || !panel) return;
    panel.close();
    const oldOverflow = document.body.style.overflow;
    const oldPadding = document.body.style.paddingBottom;
    let observer: ResizeObserver | undefined;
    if (onPolicy) {
      panel.show();
      const resize = () => { document.body.style.paddingBottom = `${panel.getBoundingClientRect().height + 24}px`; };
      observer = new ResizeObserver(resize);
      observer.observe(panel);
      resize();
    } else {
      panel.showModal();
      document.body.style.overflow = "hidden";
    }
    return () => {
      observer?.disconnect();
      panel.close();
      document.body.style.overflow = oldOverflow;
      document.body.style.paddingBottom = oldPadding;
    };
  }, [open, onPolicy]);
  const save = (all?: Choice) => {
    saveChoices({ analytics: all ?? (analytics ? "granted" : "denied"), advertising: all ?? (advertising ? "granted" : "denied") });
    setOpen(false);
    setSettings(false);
  };
  const buttonClass = "rounded-lg border border-input bg-background px-4 py-3 font-semibold text-foreground";
  return (
    <>
      <div className="bg-background px-4 py-4 text-center text-sm text-foreground">
        <Link to="/privacidade" className="underline">Privacidade</Link>
        <span aria-hidden="true"> · </span>
        <button type="button" className="underline" onClick={() => {
          setAnalytics(readChoice("analytics") === "granted");
          setAdvertising(readChoice("advertising") === "granted");
          setSettings(true); setOpen(true);
        }}>Configurações de cookies</button>
      </div>
      {open && <dialog ref={dialog} role="dialog" aria-modal={onPolicy ? undefined : true} aria-labelledby="privacy-title" onCancel={(event) => event.preventDefault()}
        className={`w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-input bg-background p-6 text-foreground shadow-xl backdrop:bg-black/50 ${onPolicy ? "fixed inset-x-0 top-auto bottom-4 mx-auto" : "m-auto"}`}>
        <h2 id="privacy-title" className="text-xl font-bold">{settings ? "Configurações de cookies" : "Sua privacidade"}</h2>
        <p className="mt-3 text-sm">Contamos visitas sem identificar você. Se aceitar, também medimos cliques. Usamos cookies publicitários para medir anúncios e apoiar publicidade personalizada. Isso nos ajuda a melhorar o site e medir nossa publicidade.</p>
        <Link to="/privacidade" className="mt-2 inline-block text-sm underline">Política de privacidade</Link>
        {settings && <div className="my-4 space-y-4 text-sm">
          <p><strong>Necessários</strong> — sempre ativos para o funcionamento do site.</p>
          {gpc && <p>O sinal de privacidade do seu navegador está ativo; os usos opcionais estão desativados.</p>}
          <label className="flex items-center justify-between gap-4"><span>Análise, fornecida pela Lovable</span><input role="switch" type="checkbox" checked={analytics && !gpc} disabled={gpc} onChange={(e) => setAnalytics(e.target.checked)} /></label>
          <label className="flex items-center justify-between gap-4"><span>Publicidade, fornecida pela Meta</span><input role="switch" type="checkbox" checked={advertising && !gpc} disabled={gpc} onChange={(e) => setAdvertising(e.target.checked)} /></label>
          <button type="button" className={`${buttonClass} w-full`} onClick={() => save()}>Salvar escolhas</button>
        </div>}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" className={buttonClass} onClick={() => save("denied")}>Recusar todos</button>
          <button type="button" className={buttonClass} onClick={() => save("granted")}>Aceitar todos</button>
        </div>
        {!settings && <button type="button" className="mt-4 w-full text-sm underline" onClick={() => setSettings(true)}>Configurações de cookies</button>}
      </dialog>}
    </>
  );
}
