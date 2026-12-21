import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import cover from "../assets/chef-marina-cover.png.asset.json";
import media0 from "../assets/recipe-image-0.png.asset.json";
import media1 from "../assets/recipe-image-1.png.asset.json";
import media2 from "../assets/recipe-image-2.png.asset.json";
import media3 from "../assets/marina-testimonial-3.png.asset.json";
import media4 from "../assets/marina-testimonial-4.png.asset.json";
import media5 from "../assets/marina-testimonial-5.png.asset.json";
import media6 from "../assets/marina-testimonial-6.png.asset.json";
import media7 from "../assets/recipe-image-7.png.asset.json";
import media8 from "../assets/recipe-image-8.png.asset.json";
import media9 from "../assets/recipe-image-9.png.asset.json";
import media10 from "../assets/recipe-image-10.png.asset.json";
import media11 from "../assets/recipe-image-11.png.asset.json";
import media12 from "../assets/recipe-image-12.png.asset.json";
import media13 from "../assets/recipe-image-13.png.asset.json";
import media14 from "../assets/recipe-image-14.png.asset.json";
import media15 from "../assets/recipe-image-15.png.asset.json";
import media16 from "../assets/recipe-image-16.png.asset.json";
import media17 from "../assets/recipe-image-17.png.asset.json";
import media18 from "../assets/recipe-image-18.png.asset.json";
import media19 from "../assets/recipe-image-19.png.asset.json";
import media20 from "../assets/recipe-image-20.png.asset.json";
import media21 from "../assets/recipe-image-21.png.asset.json";
import media22 from "../assets/recipe-image-22.png.asset.json";
import media23 from "../assets/recipe-image-23.png.asset.json";
import media24 from "../assets/recipe-image-24.png.asset.json";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "101 Pães Sem Glúten Incríveis | Chef Marina" },
      {
        name: "description",
        content:
          "Receitas práticas de pães sem glúten com a Chef Marina. Escolha seu plano a partir de R$ 14,90.",
      },
      { property: "og:title", content: "101 Pães Sem Glúten · Chef Marina" },
      {
        property: "og:description",
        content: "Pães macios, fofinhos e saborosos para o seu dia a dia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function BreadGallery() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  const slides = [media0, media1, media2];
  return (
    <div className="bread-gallery">
      <img
        src={(slides[active] ?? media0).url}
        alt={`Seleção de pães sem glúten ${active + 1}`}
        width={1280}
        height={720}
        loading="lazy"
      />
      <div className="gallery-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            disabled={!ready}
            aria-label={`Ver foto de pão ${index + 1}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
function Index() {
  const testimonialScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = testimonialScrollRef.current;
    if (!container || !window.matchMedia("(max-width: 639px)").matches) return;

    const interval = window.setInterval(() => {
      const firstSlide = container.querySelector<HTMLElement>(".testimonial-slide");
      if (!firstSlide) return;

      const styles = window.getComputedStyle(container.querySelector(".testimonial-row") as HTMLElement);
      const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
      const step = firstSlide.getBoundingClientRect().width + gap;
      const atEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - step / 2;

      container.scrollTo({
        left: atEnd ? 0 : container.scrollLeft + step,
        behavior: "smooth",
      });
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="recipe-page">
      <div className="min-h-screen bg-background text-foreground">
        <div className="fixed top-0 left-0 right-0 z-50 bg-[var(--reference-0)] text-white text-center py-2.5 px-2 font-bold text-[12px] sm:text-sm md:text-base shadow-md whitespace-nowrap overflow-hidden text-ellipsis">
          {"🍞 Receitas de pães sem glúten · com a Chef Marina"}
        </div>
        <section className="bg-orange-50 text-foreground pt-16 md:pt-20 pb-10 md:pb-14 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <p className="mb-4 text-[var(--reference-1)] font-['Outfit'] font-bold tracking-[0.3em] uppercase text-[11px] sm:text-xs md:text-sm">
              {"Aprenda a Fazer"}
            </p>
            <h1 className="flex flex-col items-center mb-2">
              <span className="text-[32px] sm:text-5xl md:text-8xl font-black text-[var(--reference-0)] font-['Outfit'] leading-[0.95] tracking-tight">
                {"101 Pães Sem Glúten"}
              </span>
              <span className="relative inline-block mt-3 md:mt-4">
                <span className="text-[40px] sm:text-6xl md:text-7xl text-[var(--reference-2)] font-['Pacifico'] -rotate-1 inline-block leading-none">
                  {"Incríveis"}
                </span>
                <svg
                  className="absolute -bottom-3 md:-bottom-4 left-0 w-full h-3 text-[var(--reference-3)] opacity-60"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,5 Q50,0 100,5 T200,5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  ></path>
                </svg>
              </span>
            </h1>
            <div className="mt-6 mb-4 flex items-center justify-center gap-3 md:gap-4">
              <div className="h-px w-8 md:w-16 bg-[var(--reference-4)]"></div>
              <p className="text-base md:text-2xl text-[var(--reference-5)] font-['Outfit'] font-light italic">
                {"com a "}
                <span className="font-bold text-[var(--reference-0)] not-italic">
                  {"Chef Marina"}
                </span>
              </p>
              <div className="h-px w-8 md:w-16 bg-[var(--reference-4)]"></div>
            </div>
            <div className="flex justify-center mb-2 sm:overflow-visible overflow-hidden">
              <img
                src={cover.url}
                alt="+101 Pães sem Glúten da Chef Marina"
                className="cover-photo"
                width="1446"
                height="1087"
                fetchPriority="high"
              />
            </div>
            <div className="mb-4">
              <p className="text-[13.5px] md:text-[17.6px] font-semibold max-w-xl mx-auto leading-relaxed text-stone-500">
                {
                  "Receitas práticas de pães sem glúten diferentes para você saborear todos os dias, com leveza e muito prazer"
                }
              </p>
            </div>
            <div className="text-center mb-5">
              <p className="text-red-600 line-through font-bold text-sm md:text-base leading-tight">
                {"De R$97 por apenas"}
              </p>
              <p className="text-[var(--reference-6)] font-black text-[2.59rem] md:text-[3.45rem] leading-none mt-1">
                {"R$ 14,90"}
              </p>
            </div>
            <a
              className="inline-flex items-center justify-center whitespace-nowrap max-w-full rounded-xl font-extrabold text-white uppercase tracking-tight bg-[var(--reference-6)] hover:bg-[var(--reference-7)] transition-all hover:-translate-y-1 hover:shadow-2xl text-[17px] sm:text-xl md:text-[27px] px-6 sm:px-9 md:px-14 py-[18px] sm:py-[22px] md:py-7"
              href="#offer"
            >
              {"QUERO AS RECEITAS!"}
            </a>
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mt-4 text-[10px] md:text-xs text-foreground/60">
              <span>{"📱 Acesso imediato no e-mail"}</span>
              <span>{"🔒 Compra 100% Segura"}</span>
              <span>{"🛡️ 15 Dias de Garantia Total"}</span>
            </div>
          </div>
        </section>
        <section className="pt-6 pb-10 px-4 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-xl mx-auto mb-16">
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-3 md:gap-4">
                  <span className="h-px w-10 md:w-16 bg-[var(--reference-0)]/50"></span>
                  <h2 className="font-['Outfit'] font-black uppercase tracking-[0.18em] text-[17px] sm:text-[19px] md:text-2xl text-[var(--reference-8)] whitespace-nowrap pr-[0.18em]">
                    {"Benefícios do Produto"}
                  </h2>
                  <span className="h-px w-10 md:w-16 bg-[var(--reference-0)]/50"></span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                <div className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2 border border-stone-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                  <span className="shrink-0 w-9 h-9 rounded-lg bg-linear-to-br from-orange-50 to-amber-100 flex items-center justify-center text-lg">
                    {"🍞"}
                  </span>
                  <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                    {"Mais de 101 receitas de pães sem glúten"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2 border border-stone-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                  <span className="shrink-0 w-9 h-9 rounded-lg bg-linear-to-br from-orange-50 to-amber-100 flex items-center justify-center text-lg">
                    {"🌿"}
                  </span>
                  <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                    {"Sem glúten, leves e fáceis de digerir"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2 border border-stone-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                  <span className="shrink-0 w-9 h-9 rounded-lg bg-linear-to-br from-orange-50 to-amber-100 flex items-center justify-center text-lg">
                    {"📖"}
                  </span>
                  <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                    {"Receitas simples e passo a passo"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2 border border-stone-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                  <span className="shrink-0 w-9 h-9 rounded-lg bg-linear-to-br from-orange-50 to-amber-100 flex items-center justify-center text-lg">
                    {"☕"}
                  </span>
                  <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                    {"Do café da manhã ao lanche da tarde"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2 border border-stone-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                  <span className="shrink-0 w-9 h-9 rounded-lg bg-linear-to-br from-orange-50 to-amber-100 flex items-center justify-center text-lg">
                    {"🪶"}
                  </span>
                  <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                    {"Pães macios, fofinhos e saborosos"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2 border border-stone-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                  <span className="shrink-0 w-9 h-9 rounded-lg bg-linear-to-br from-orange-50 to-amber-100 flex items-center justify-center text-lg">
                    {"👩‍🍳"}
                  </span>
                  <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                    {"Fáceis, mesmo para iniciantes"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2 border border-stone-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                  <span className="shrink-0 w-9 h-9 rounded-lg bg-linear-to-br from-orange-50 to-amber-100 flex items-center justify-center text-lg">
                    {"✨"}
                  </span>
                  <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                    {"Chega de pão seco e sem graça"}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2 border border-stone-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                  <span className="shrink-0 w-9 h-9 rounded-lg bg-linear-to-br from-orange-50 to-amber-100 flex items-center justify-center text-lg">
                    {"📱"}
                  </span>
                  <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                    {"Acesso no celular ou para imprimir"}
                  </span>
                </div>
              </div>
              <div className="text-center">
                <a
                  className="inline-flex items-center justify-center whitespace-nowrap max-w-full rounded-xl font-extrabold text-white uppercase tracking-tight bg-[var(--reference-6)] hover:bg-[var(--reference-7)] transition-all hover:-translate-y-1 hover:shadow-2xl text-[15px] sm:text-lg md:text-xl px-5 sm:px-7 md:px-12 py-4 sm:py-[18px] md:py-[22px]"
                  href="#offer"
                >
                  {"Sim, Quero Comer Bem com Mais Leveza"}
                </a>
              </div>
            </div>
            <div className="flex justify-center mb-10">
              <div className="relative w-full max-w-md">
                <BreadGallery />
              </div>
            </div>
            <div className="text-center mb-10">
              <h2 className="font-['Outfit'] font-black text-xl md:text-3xl text-[var(--reference-8)] leading-tight">
                {"Veja o que estão dizendo das"}
              </h2>
              <div className="relative inline-block mt-2">
                <span className="font-['Pacifico'] text-6xl md:text-[110px] text-[var(--reference-0)] -rotate-2 inline-block leading-none drop-shadow-sm">
                  {"receitas"}
                </span>
                <svg
                  className="absolute -bottom-3 md:-bottom-5 left-0 w-full h-3 md:h-5 text-[var(--reference-3)] opacity-70"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,5 Q50,0 100,5 T200,5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  ></path>
                </svg>
              </div>
            </div>
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10">
              <div
                className="testimonial-gallery"
                role="region"
                aria-roledescription="carousel"
                aria-label="Depoimentos sobre as receitas"
              >
                <div className="testimonial-scroll" ref={testimonialScrollRef}>
                  <div className="testimonial-row">
                    <div role="group" aria-roledescription="slide" className="testimonial-slide">
                      <img
                        src={media3.url}
                        alt="Depoimento 1"
                        className="w-full rounded-2xl"
                        width="900"
                        height="1600"
                        loading="lazy"
                      />
                    </div>
                    <div role="group" aria-roledescription="slide" className="testimonial-slide">
                      <img
                        src={media4.url}
                        alt="Depoimento 2"
                        className="w-full rounded-2xl"
                        width="900"
                        height="1600"
                        loading="lazy"
                      />
                    </div>
                    <div role="group" aria-roledescription="slide" className="testimonial-slide">
                      <img
                        src={media5.url}
                        alt="Depoimento 3"
                        className="w-full rounded-2xl"
                        width="900"
                        height="1600"
                        loading="lazy"
                      />
                    </div>
                    <div role="group" aria-roledescription="slide" className="testimonial-slide">
                      <img
                        src={media6.url}
                        alt="Depoimento 4"
                        className="w-full rounded-2xl"
                        width="304"
                        height="479"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-center gap-2 text-[var(--brand-green)] font-semibold text-sm md:text-base animate-pulse">
                <span aria-hidden="true">{"👈"}</span>
                <span>{"Arraste para ver mais depoimentos"}</span>
                <span aria-hidden="true">{"👉"}</span>
              </div>
            </div>
          </div>
        </section>
        <section className="pt-6 pb-8 px-3 bg-[var(--reference-9)]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6 md:mb-12">
              <div className="inline-flex items-center gap-3 md:gap-4 mb-3">
                <span className="h-px w-10 md:w-16 bg-[var(--reference-0)]/50"></span>
                <span className="font-['Outfit'] font-bold uppercase tracking-[0.32em] text-[10px] md:text-xs text-[var(--reference-0)]">
                  {"O cardápio"}
                </span>
                <span className="h-px w-10 md:w-16 bg-[var(--reference-0)]/50"></span>
              </div>
              <h2 className="font-['Outfit'] font-black text-3xl md:text-6xl leading-[1.02] tracking-tight">
                <span className="bg-linear-to-r from-[var(--reference-2)] to-[var(--reference-8)] bg-clip-text text-transparent">
                  {"Veja o que você vai preparar"}
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition-transform flex flex-col">
                <img
                  src={media7.url}
                  alt="BASE SEM GLÚTEN DE FRIGIDEIRA"
                  className="w-full aspect-square object-cover"
                  width="400"
                  height="300"
                  loading="lazy"
                />
                <div className="p-2.5 md:p-4 flex flex-col items-center text-center flex-1">
                  <h3 className="font-black text-[var(--reference-0)] text-xs md:text-base mb-1.5 md:mb-2 leading-tight">
                    {"BASE SEM GLÚTEN DE FRIGIDEIRA"}
                  </h3>
                  <p className="text-[11px] md:text-sm text-muted-foreground leading-snug mb-2 md:mb-3">
                    {"Prática, rápida e sem forno"}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition-transform flex flex-col">
                <img
                  src={media8.url}
                  alt="QUEIJINHO ASSADO FÁCIL"
                  className="w-full aspect-square object-cover"
                  width="400"
                  height="300"
                  loading="lazy"
                />
                <div className="p-2.5 md:p-4 flex flex-col items-center text-center flex-1">
                  <h3 className="font-black text-[var(--reference-0)] text-xs md:text-base mb-1.5 md:mb-2 leading-tight">
                    {"QUEIJINHO ASSADO FÁCIL"}
                  </h3>
                  <p className="text-[11px] md:text-sm text-muted-foreground leading-snug mb-2 md:mb-3">
                    {"Sabor de pão de queijo em minutos"}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition-transform flex flex-col">
                <img
                  src={media9.url}
                  alt="CASEIRO FOFINHO TRADICIONAL"
                  className="w-full aspect-square object-cover"
                  width="400"
                  height="300"
                  loading="lazy"
                />
                <div className="p-2.5 md:p-4 flex flex-col items-center text-center flex-1">
                  <h3 className="font-black text-[var(--reference-0)] text-xs md:text-base mb-1.5 md:mb-2 leading-tight">
                    {"CASEIRO FOFINHO TRADICIONAL"}
                  </h3>
                  <p className="text-[11px] md:text-sm text-muted-foreground leading-snug mb-2 md:mb-3">
                    {"Macio, leve e como o de padaria"}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition-transform flex flex-col">
                <img
                  src={media10.url}
                  alt="PERFEITO PARA HAMBÚRGUER"
                  className="w-full aspect-square object-cover"
                  width="400"
                  height="300"
                  loading="lazy"
                />
                <div className="p-2.5 md:p-4 flex flex-col items-center text-center flex-1">
                  <h3 className="font-black text-[var(--reference-0)] text-xs md:text-base mb-1.5 md:mb-2 leading-tight">
                    {"PERFEITO PARA HAMBÚRGUER"}
                  </h3>
                  <p className="text-[11px] md:text-sm text-muted-foreground leading-snug mb-2 md:mb-3">
                    {"Estruturado, dourado e irresistível"}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition-transform flex flex-col">
                <img
                  src={media11.url}
                  alt="DOCE MACIO SEM AÇÚCAR"
                  className="w-full aspect-square object-cover"
                  width="400"
                  height="300"
                  loading="lazy"
                />
                <div className="p-2.5 md:p-4 flex flex-col items-center text-center flex-1">
                  <h3 className="font-black text-[var(--reference-0)] text-xs md:text-base mb-1.5 md:mb-2 leading-tight">
                    {"DOCE MACIO SEM AÇÚCAR"}
                  </h3>
                  <p className="text-[11px] md:text-sm text-muted-foreground leading-snug mb-2 md:mb-3">
                    {"Adocicado na medida certa e leve"}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition-transform flex flex-col">
                <img
                  src={media12.url}
                  alt="LEVINHO SEM LACTOSE"
                  className="w-full aspect-square object-cover"
                  width="400"
                  height="300"
                  loading="lazy"
                />
                <div className="p-2.5 md:p-4 flex flex-col items-center text-center flex-1">
                  <h3 className="font-black text-[var(--reference-0)] text-xs md:text-base mb-1.5 md:mb-2 leading-tight">
                    {"LEVINHO SEM LACTOSE"}
                  </h3>
                  <p className="text-[11px] md:text-sm text-muted-foreground leading-snug mb-2 md:mb-3">
                    {"Fofinho, delicado e fácil de digerir"}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition-transform flex flex-col">
                <img
                  src={media13.url}
                  alt="INTEGRAL LEVE DO DIA A DIA"
                  className="w-full aspect-square object-cover"
                  width="400"
                  height="300"
                  loading="lazy"
                />
                <div className="p-2.5 md:p-4 flex flex-col items-center text-center flex-1">
                  <h3 className="font-black text-[var(--reference-0)] text-xs md:text-base mb-1.5 md:mb-2 leading-tight">
                    {"INTEGRAL LEVE DO DIA A DIA"}
                  </h3>
                  <p className="text-[11px] md:text-sm text-muted-foreground leading-snug mb-2 md:mb-3">
                    {"Nutritivo, saboroso e cheio de fibras"}
                  </p>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition-transform flex flex-col">
                <img
                  src={media14.url}
                  alt="MASSA RÁPIDA DE LIQUIDIFICADOR"
                  className="w-full aspect-square object-cover"
                  width="400"
                  height="300"
                  loading="lazy"
                />
                <div className="p-2.5 md:p-4 flex flex-col items-center text-center flex-1">
                  <h3 className="font-black text-[var(--reference-0)] text-xs md:text-base mb-1.5 md:mb-2 leading-tight">
                    {"MASSA RÁPIDA DE LIQUIDIFICADOR"}
                  </h3>
                  <p className="text-[11px] md:text-sm text-muted-foreground leading-snug mb-2 md:mb-3">
                    {"Sem sujeira, sem esforço e em minutos"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-8 px-4 bg-background">
          <div className="max-w-5xl mx-auto">
            <div className="bg-linear-to-br from-[var(--reference-10)] to-[var(--reference-11)] text-[var(--reference-12)] rounded-3xl p-8 md:p-14 shadow-2xl">
              <div className="text-center mb-3">
                <div className="font-['Outfit'] font-black text-[72px] md:text-[140px] text-[var(--reference-13)] leading-none tracking-tight drop-shadow-[0_4px_12px_rgba(59,36,18,0.15)]">
                  {"+101"}
                </div>
                <p className="font-['Outfit'] font-bold text-[var(--reference-12)] text-base md:text-2xl mt-1 md:mt-2 leading-tight">
                  {"outras receitas"}{" "}
                  <span className="font-['Pacifico'] font-normal text-[var(--reference-14)] text-3xl md:text-5xl inline-block -rotate-2 align-baseline mx-1">
                    {"incríveis"}
                  </span>
                  <br className="sm:hidden" />
                  {" da Chef Marina!"}
                </p>
              </div>
              <div className="flex justify-center my-6 md:my-8">
                <img
                  src={cover.url}
                  alt="Banner do curso +101 Pães Sem Glúten Incríveis da Chef Marina"
                  loading="lazy"
                  className="w-full max-w-2xl h-auto drop-shadow-2xl"
                  width="1446"
                  height="1087"
                />
              </div>
              <p className="text-center text-[var(--reference-13)] mb-8 text-base md:text-lg font-semibold">
                {"Divididas em categorias completas:"}
              </p>
              <div className="flex flex-col items-center gap-2 md:gap-3 mb-10">
                <span className="bg-white/70 backdrop-blur border border-[var(--reference-15)]/30 rounded-full px-4 md:px-5 py-2 md:py-2.5 text-[11px] md:text-base font-semibold text-center whitespace-nowrap text-[var(--reference-12)]">
                  {"🍞 Pães Caseiros do Dia a Dia (25 receitas)"}
                </span>
                <span className="bg-white/70 backdrop-blur border border-[var(--reference-15)]/30 rounded-full px-4 md:px-5 py-2 md:py-2.5 text-[11px] md:text-base font-semibold text-center whitespace-nowrap text-[var(--reference-12)]">
                  {"🥖 Pães Artesanais e Especiais (20 receitas)"}
                </span>
                <span className="bg-white/70 backdrop-blur border border-[var(--reference-15)]/30 rounded-full px-4 md:px-5 py-2 md:py-2.5 text-[11px] md:text-base font-semibold text-center whitespace-nowrap text-[var(--reference-12)]">
                  {"🧀 Pães de Queijo e Variações Sem Glúten (15 receitas)"}
                </span>
                <span className="bg-white/70 backdrop-blur border border-[var(--reference-15)]/30 rounded-full px-4 md:px-5 py-2 md:py-2.5 text-[11px] md:text-base font-semibold text-center whitespace-nowrap text-[var(--reference-12)]">
                  {"🍔 Pães para Lanches e Hambúrguer (15 receitas)"}
                </span>
                <span className="bg-white/70 backdrop-blur border border-[var(--reference-15)]/30 rounded-full px-4 md:px-5 py-2 md:py-2.5 text-[11px] md:text-base font-semibold text-center whitespace-nowrap text-[var(--reference-12)]">
                  {"🥐 Pães Doces e Especiais (10 receitas)"}
                </span>
                <span className="bg-white/70 backdrop-blur border border-[var(--reference-15)]/30 rounded-full px-4 md:px-5 py-2 md:py-2.5 text-[11px] md:text-base font-semibold text-center whitespace-nowrap text-[var(--reference-12)]">
                  {"⚡ Pães Rápidos e de Liquidificador (8 receitas)"}
                </span>
                <span className="bg-white/70 backdrop-blur border border-[var(--reference-15)]/30 rounded-full px-4 md:px-5 py-2 md:py-2.5 text-[11px] md:text-base font-semibold text-center whitespace-nowrap text-[var(--reference-12)]">
                  {"🌾 Pães Funcionais e Mais Leves (8 receitas)"}
                </span>
              </div>
              <div className="text-center">
                <a
                  className="inline-flex items-center justify-center whitespace-nowrap max-w-full rounded-xl font-extrabold text-white uppercase tracking-tight bg-[var(--reference-13)] hover:bg-[var(--reference-16)] shadow-[0_10px_25px_-5px_rgba(92,46,16,0.45)] transition-all hover:-translate-y-1 hover:shadow-2xl text-[15px] sm:text-lg md:text-xl px-5 sm:px-7 md:px-12 py-4 sm:py-[18px] md:py-[22px]"
                  href="#offer"
                >
                  {"Quero Todas as Receitas"}
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="py-8 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-7">
              <h2 className="font-['Outfit'] font-black text-2xl md:text-4xl leading-tight tracking-tight">
                <span className="bg-linear-to-r from-[var(--reference-2)] to-[var(--reference-8)] bg-clip-text text-transparent">
                  {"Este cardápio é para você que:"}
                </span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2.5 bg-linear-to-r from-[var(--brand-cream)] to-white rounded-xl px-3.5 py-2.5 border border-stone-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                <span className="shrink-0 w-6 h-6 rounded-full bg-[var(--brand-orange)]/15 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-[var(--brand-orange)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                  {"Quer comer melhor sem abrir mão do sabor"}
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-linear-to-r from-[var(--brand-cream)] to-white rounded-xl px-3.5 py-2.5 border border-stone-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                <span className="shrink-0 w-6 h-6 rounded-full bg-[var(--brand-orange)]/15 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-[var(--brand-orange)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                  {"Sente que açúcar, glúten ou lactose não fazem bem pra você"}
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-linear-to-r from-[var(--brand-cream)] to-white rounded-xl px-3.5 py-2.5 border border-stone-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                <span className="shrink-0 w-6 h-6 rounded-full bg-[var(--brand-orange)]/15 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-[var(--brand-orange)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                  {"Quer preparar receitas leves, bonitas e realmente gostosas em casa"}
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-linear-to-r from-[var(--brand-cream)] to-white rounded-xl px-3.5 py-2.5 border border-stone-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                <span className="shrink-0 w-6 h-6 rounded-full bg-[var(--brand-orange)]/15 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-[var(--brand-orange)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                  {"Já cansou de sempre fazer as mesmas coisas e não ter ideias novas"}
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-linear-to-r from-[var(--brand-cream)] to-white rounded-xl px-3.5 py-2.5 border border-stone-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                <span className="shrink-0 w-6 h-6 rounded-full bg-[var(--brand-orange)]/15 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-[var(--brand-orange)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                  {
                    "Precisa de opções práticas para o café da manhã, almoço, jantar e até sobremesas"
                  }
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-linear-to-r from-[var(--brand-cream)] to-white rounded-xl px-3.5 py-2.5 border border-stone-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 hover:shadow-md transition-all">
                <span className="shrink-0 w-6 h-6 rounded-full bg-[var(--brand-orange)]/15 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-[var(--brand-orange)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </span>
                <span className="font-medium text-[13px] md:text-sm text-stone-700 leading-snug">
                  {"Quer ver a família comendo bem, sem nem perceber que é mais saudável"}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="py-8 px-4 bg-[var(--brand-cream)]">
          <div className="max-w-6xl mx-auto text-center">
            <span className="inline-block bg-[var(--brand-orange)] text-white text-xs md:text-sm font-bold uppercase px-4 py-1.5 rounded-full mb-4">
              {"🎁 Presente Especial"}
            </span>
            <div className="mb-12">
              <div className="inline-flex items-center gap-3 md:gap-4 mb-4">
                <span className="h-px w-10 md:w-16 bg-[var(--reference-0)]/50"></span>
                <span className="font-['Outfit'] font-bold uppercase tracking-[0.32em] text-[10px] md:text-xs text-[var(--reference-0)]">
                  {"de brinde"}
                </span>
                <span className="h-px w-10 md:w-16 bg-[var(--reference-0)]/50"></span>
              </div>
              <h2 className="font-['Outfit'] font-black text-3xl md:text-5xl leading-[1.05] tracking-tight">
                <span className="bg-linear-to-r from-[var(--reference-2)] to-[var(--reference-8)] bg-clip-text text-transparent">
                  {"Ao comprar hoje você"}
                  <br className="hidden md:block" />
                  {" ganha três bônus exclusivos"}
                </span>
              </h2>
            </div>
            <div className="flex flex-col gap-4 md:gap-5 mb-10 max-w-3xl mx-auto">
              <div className="relative bg-white rounded-2xl shadow-md overflow-hidden flex items-stretch gap-3 md:gap-5 text-left">
                <div className="relative shrink-0">
                  <img
                    src={media15.url}
                    alt="Lista de compras para receitas sem açúcar, sem glúten e sem lactose"
                    loading="lazy"
                    width="1280"
                    height="1280"
                    className="w-24 h-full md:w-36 object-cover"
                  />
                  <span className="absolute top-0 left-0 bg-[var(--brand-orange)] text-white text-[9px] md:text-[11px] font-black uppercase px-2 py-0.5 rounded-br-lg rounded-tl-lg shadow">
                    {"BÔNUS "}
                    {"1"}
                  </span>
                </div>
                <div className="flex-1 min-w-0 py-3 pr-3 md:py-4 md:pr-5">
                  <h3 className="font-black text-[15px] md:text-xl text-[var(--brand-green)] leading-tight mb-1.5">
                    {"Lista de Compras Essenciais"}
                  </h3>
                  <p className="text-[12px] md:text-sm text-stone-600 leading-snug mb-2.5">
                    {"Ingredientes certos para montar sua despensa sem erro."}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-stone-400 line-through font-bold text-[12px] md:text-sm">
                      {"R$ 29,90"}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-green-100 text-[var(--brand-green)] text-[11px] md:text-sm font-black uppercase px-3 py-1 rounded-full">
                      {"✓ Grátis Hoje"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative bg-white rounded-2xl shadow-md overflow-hidden flex items-stretch gap-3 md:gap-5 text-left">
                <div className="relative shrink-0">
                  <img
                    src={media16.url}
                    alt="Cardápio de 30 dias com refeições leves e práticas"
                    loading="lazy"
                    width="1280"
                    height="1280"
                    className="w-24 h-full md:w-36 object-cover"
                  />
                  <span className="absolute top-0 left-0 bg-[var(--brand-orange)] text-white text-[9px] md:text-[11px] font-black uppercase px-2 py-0.5 rounded-br-lg rounded-tl-lg shadow">
                    {"BÔNUS "}
                    {"2"}
                  </span>
                </div>
                <div className="flex-1 min-w-0 py-3 pr-3 md:py-4 md:pr-5">
                  <h3 className="font-black text-[15px] md:text-xl text-[var(--brand-green)] leading-tight mb-1.5">
                    {"Cardápio de 30 Dias"}
                  </h3>
                  <p className="text-[12px] md:text-sm text-stone-600 leading-snug mb-2.5">
                    {"Ideias prontas para variar suas refeições o mês inteiro."}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-stone-400 line-through font-bold text-[12px] md:text-sm">
                      {"R$ 39,90"}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-green-100 text-[var(--brand-green)] text-[11px] md:text-sm font-black uppercase px-3 py-1 rounded-full">
                      {"✓ Grátis Hoje"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative bg-white rounded-2xl shadow-md overflow-hidden flex items-stretch gap-3 md:gap-5 text-left">
                <div className="relative shrink-0">
                  <img
                    src={media17.url}
                    alt="Guia de substituições para açúcar, glúten e lactose"
                    loading="lazy"
                    width="1280"
                    height="1280"
                    className="w-24 h-full md:w-36 object-cover"
                  />
                  <span className="absolute top-0 left-0 bg-[var(--brand-orange)] text-white text-[9px] md:text-[11px] font-black uppercase px-2 py-0.5 rounded-br-lg rounded-tl-lg shadow">
                    {"BÔNUS "}
                    {"3"}
                  </span>
                </div>
                <div className="flex-1 min-w-0 py-3 pr-3 md:py-4 md:pr-5">
                  <h3 className="font-black text-[15px] md:text-xl text-[var(--brand-green)] leading-tight mb-1.5">
                    {"Guia de Substituições"}
                  </h3>
                  <p className="text-[12px] md:text-sm text-stone-600 leading-snug mb-2.5">
                    {"Trocas simples para manter sabor, textura e cremosidade."}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-stone-400 line-through font-bold text-[12px] md:text-sm">
                      {"R$ 24,90"}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-green-100 text-[var(--brand-green)] text-[11px] md:text-sm font-black uppercase px-3 py-1 rounded-full">
                      {"✓ Grátis Hoje"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-linear-to-br from-[var(--reference-10)] to-[var(--reference-11)] text-[var(--reference-12)] font-black uppercase rounded-2xl py-5 px-6 text-lg md:text-2xl shadow-lg">
              {"💚 VALOR TOTAL DOS BÔNUS → TUDO GRÁTIS HOJE!"}
            </div>
          </div>
        </section>
        <section
          id="offer"
          className="py-10 px-4 bg-linear-to-br from-[var(--reference-10)] to-[var(--reference-11)] scroll-mt-14"
        >
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-center text-[var(--reference-12)] mb-3 uppercase">
              {"Escolha seu plano"}
            </h2>
            <p className="text-center text-[var(--reference-13)] text-base md:text-lg font-semibold mb-10">
              {"Oferta especial por tempo limitado · Acesso imediato"}
            </p>
            <div className="grid grid-cols-2 gap-2 md:gap-8 items-stretch">
              <div className="relative bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden flex flex-col border-t-[6px] md:border-t-[10px] border-[var(--brand-orange)] pt-3 px-2 pb-3 md:pt-8 md:px-8 md:pb-8">
                <div className="flex justify-center mb-3 md:mb-6">
                  <span className="inline-flex items-center gap-1 md:gap-2 bg-orange-100 text-[var(--brand-orange)] font-black uppercase text-[9px] md:text-sm px-2.5 md:px-5 py-1 md:py-2 rounded-full">
                    {"⚡ Oferta Básica"}
                  </span>
                </div>
                <h3 className="text-base md:text-3xl font-black text-center text-[var(--brand-orange)] mb-3 md:mb-6 leading-tight">
                  {"+101 Pães Sem Glúten"}
                </h3>
                <ul className="space-y-1.5 md:space-y-3 mb-4 md:mb-6 text-left">
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <svg
                      className="w-6 h-6 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={"var(--reference-6)"}
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"101 Receitas de Pães Sem Glúten"}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <svg
                      className="w-6 h-6 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={"var(--reference-6)"}
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"Acesso Vitalício"}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <svg
                      className="w-6 h-6 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={"var(--reference-6)"}
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"Entrega Imediata por E-mail"}
                    </span>
                  </li>
                </ul>
                <div className="mt-auto text-center pt-3 md:pt-6">
                  <p className="text-red-600 line-through font-bold text-[11px] md:text-base">
                    {"De R$ 97,00 por apenas"}
                  </p>
                  <p className="text-[2.16rem] md:text-[4.3rem] font-black text-[var(--brand-green)] my-1 md:my-2 leading-none">
                    {"R$ 14,90"}
                  </p>
                  <div className="flex justify-center mt-2 md:mt-4 flex-col items-center">
                    <a
                      className="inline-flex items-center justify-center whitespace-nowrap max-w-full rounded-xl font-extrabold text-white uppercase tracking-tight bg-[var(--reference-6)] hover:bg-[var(--reference-7)] transition-all hover:-translate-y-1 hover:shadow-2xl text-[15px] sm:text-lg md:text-xl px-5 sm:px-7 md:px-12 py-4 sm:py-[18px] md:py-[22px]"
                      href="https://pay.cakto.com.br/utfb3vi_1521357"
                      aria-label="Comprar Agora por R$ 14,90"
                    >
                      {"Comprar Agora"}
                    </a>
                    <p className="checkout-note">{"Pagamento pela Cakto"}</p>
                  </div>
                </div>
              </div>
              <div
                id="super-offer"
                className="relative bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden flex flex-col border-t-[6px] md:border-t-[10px] border-[var(--brand-green)] pt-3 px-2 pb-3 md:pt-6 md:px-8 md:pb-8 scroll-mt-4 md:-mt-2"
              >
                <div className="flex justify-center mb-2 md:mb-3">
                  <span className="bg-red-600 text-white font-black uppercase text-[9px] md:text-xs px-2.5 md:px-3 py-0.5 md:py-1 rounded-full shadow-lg whitespace-nowrap">
                    {"Mais Vendida"}
                  </span>
                </div>
                <div className="flex justify-center mb-3 md:mb-6">
                  <span className="inline-flex items-center gap-1 md:gap-2 bg-[var(--brand-orange)] text-white font-black uppercase text-[9px] md:text-sm px-2.5 md:px-5 py-1 md:py-2 rounded-full shadow">
                    {"🔥 Super Oferta"}
                  </span>
                </div>
                <h3 className="text-base md:text-3xl font-black text-center text-[var(--brand-orange)] mb-3 md:mb-6 leading-tight">
                  {"+200 Pães Sem Glúten Premium"}
                </h3>
                <ul className="space-y-1.5 md:space-y-3 mb-3 md:mb-4 text-left">
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <svg
                      className="w-6 h-6 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={"var(--reference-6)"}
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"200 Receitas de Pães Sem Glúten Premium"}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <svg
                      className="w-6 h-6 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={"var(--reference-6)"}
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"Pães Artesanais, Doces e Especiais"}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <svg
                      className="w-6 h-6 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={"var(--reference-6)"}
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"Pães Rápidos e de Liquidificador"}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <svg
                      className="w-6 h-6 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={"var(--reference-6)"}
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"Acesso Vitalício"}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <svg
                      className="w-6 h-6 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={"var(--reference-6)"}
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"Entrega Imediata por E-mail"}
                    </span>
                  </li>
                </ul>
                <p className="text-center text-[var(--brand-orange)] font-black uppercase text-[11px] md:text-base mt-1 md:mt-2 mb-2 md:mb-3">
                  {"Bônus Exclusivos!"}
                </p>
                <ul className="space-y-1.5 md:space-y-2.5 mb-4 md:mb-6 text-left">
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <span className="text-sm md:text-xl leading-none shrink-0">{"🎁"}</span>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"Cardápio de 30 Dias com Refeições Leves"}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <span className="text-sm md:text-xl leading-none shrink-0">{"🎁"}</span>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"Guia de Substituições Inteligentes"}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5 md:gap-2">
                    <span className="text-sm md:text-xl leading-none shrink-0">{"🎁"}</span>
                    <span className="font-semibold text-[11px] md:text-base leading-snug">
                      {"Lista de Compras Essenciais"}
                    </span>
                  </li>
                </ul>
                <div className="mt-auto text-center pt-2">
                  <p className="text-red-600 line-through font-bold text-[11px] md:text-base">
                    {"De R$ 197,00 por apenas"}
                  </p>
                  <p className="text-[2.16rem] md:text-[4.3rem] font-black text-[var(--brand-green)] my-1 md:my-2 leading-none">
                    {"R$ 21,90"}
                  </p>
                  <div
                    id="super-cta"
                    className="flex justify-center mt-2 md:mt-4 scroll-mt-24 flex-col items-center"
                  >
                    <a
                      className="inline-flex items-center justify-center whitespace-nowrap max-w-full rounded-xl font-extrabold text-white uppercase tracking-tight bg-[var(--reference-6)] hover:bg-[var(--reference-7)] transition-all hover:-translate-y-1 hover:shadow-2xl text-[15px] sm:text-lg md:text-xl px-5 sm:px-7 md:px-12 py-4 sm:py-[18px] md:py-[22px]"
                      href="https://pay.cakto.com.br/34uoaxd"
                      aria-label="Comprar Agora por R$ 21,90"
                    >
                      {"Comprar Agora"}
                    </a>
                    <p className="checkout-note">{"Pagamento pela Cakto"}</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center text-[var(--reference-13)] text-sm mt-8">
              {"📲 Acesso às receitas após a compra"}
            </p>
          </div>
        </section>
        <section className="py-8 px-4 bg-white">
          <div className="max-w-3xl mx-auto px-4 mt-14">
            <div className="text-center mb-2">
              <div className="font-['Outfit'] font-black text-6xl md:text-8xl text-[var(--brand-green)] leading-none tracking-tight">
                {"3.500+"}
              </div>
              <h3 className="font-['Outfit'] font-bold text-base md:text-xl text-[var(--brand-green)]/85 mt-2 leading-tight">
                {"pessoas já"}{" "}
                <span className="font-['Pacifico'] font-normal text-[var(--reference-2)] text-2xl md:text-4xl inline-block -rotate-2 align-baseline mx-1">
                  {"transformaram"}
                </span>{" "}
                {"sua rotina na cozinha"}
              </h3>
            </div>
            <p className="text-center text-foreground/70 mt-2 mb-6">
              {"Veja o que quem já comprou está falando."}
            </p>
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 flex items-center gap-6">
              <div className="text-center shrink-0">
                <div className="text-5xl md:text-6xl font-black text-[var(--brand-green)]">
                  {"4.9"}
                </div>
                <div className="text-[var(--brand-orange)] text-lg">{"★★★★★"}</div>
                <div className="text-xs text-foreground/60 mt-1">{"3.541 avaliações"}</div>
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground/70 w-3">{"5"}</span>
                  <div className="flex-1 h-2.5 bg-foreground/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--brand-orange)]" style={{ width: "96%" }}></div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground/70 w-3">{"4"}</span>
                  <div className="flex-1 h-2.5 bg-foreground/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--brand-orange)]" style={{ width: "28%" }}></div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground/70 w-3">{"3"}</span>
                  <div className="flex-1 h-2.5 bg-foreground/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--brand-orange)]" style={{ width: "8%" }}></div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground/70 w-3">{"2"}</span>
                  <div className="flex-1 h-2.5 bg-foreground/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--brand-orange)]" style={{ width: "4%" }}></div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground/70 w-3">{"1"}</span>
                  <div className="flex-1 h-2.5 bg-foreground/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--brand-orange)]" style={{ width: "2%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-3xl mx-auto px-4 mt-10 grid md:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl shadow-md p-5 border border-foreground/5">
              <div className="text-[var(--brand-orange)] text-sm mb-2">{"★★★★★"}</div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ backgroundColor: "#ef4444" }}
                >
                  {"AM"}
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">{"Ana M."}</div>
                  <div className="text-xs text-foreground/60">{"12 de março de 2025"}</div>
                </div>
              </div>
              <p className="text-sm text-foreground/80 mb-3 leading-relaxed">
                {
                  "Eu já tinha tentado várias receitas de pão sem glúten e sempre ficava duro. O pão caseiro fofinho desse material salvou meu café da manhã. Ficou macio de verdade."
                }
              </p>
              <img
                src={media18.url}
                alt="Receita"
                className="w-28 h-28 object-cover rounded-xl mb-4"
                width="686"
                height="386"
                loading="lazy"
              />
              <div className="flex gap-2"></div>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-5 border border-foreground/5">
              <div className="text-[var(--brand-orange)] text-sm mb-2">{"★★★★★"}</div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ backgroundColor: "#10b981" }}
                >
                  {"JS"}
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">{"Juliana S."}</div>
                  <div className="text-xs text-foreground/60">{"3 de abril de 2025"}</div>
                </div>
              </div>
              <p className="text-sm text-foreground/80 mb-3 leading-relaxed">
                {
                  "Comprei pelas receitas de pão de queijo e pão de hambúrguer. Meus filhos amaram e nem perceberam que era sem glúten. Já virou rotina aqui em casa."
                }
              </p>
              <img
                src={media19.url}
                alt="Receita"
                className="w-28 h-28 object-cover rounded-xl mb-4"
                width="768"
                height="768"
                loading="lazy"
              />
              <div className="flex gap-2"></div>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-5 border border-foreground/5">
              <div className="text-[var(--brand-orange)] text-sm mb-2">{"★★★★★"}</div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ backgroundColor: "#a855f7" }}
                >
                  {"CF"}
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">{"Camila F."}</div>
                  <div className="text-xs text-foreground/60">{"28 de março de 2025"}</div>
                </div>
              </div>
              <p className="text-sm text-foreground/80 mb-3 leading-relaxed">
                {
                  "Sou celíaca e sempre gastava muito comprando pão pronto. Agora faço em casa com ingredientes simples e o resultado é bem melhor que os de padaria sem glúten."
                }
              </p>
              <img
                src={media20.url}
                alt="Receita"
                className="w-28 h-28 object-cover rounded-xl mb-4"
                width="640"
                height="480"
                loading="lazy"
              />
              <div className="flex gap-2"></div>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-5 border border-foreground/5">
              <div className="text-[var(--brand-orange)] text-sm mb-2">{"★★★★★"}</div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ backgroundColor: "#f97316" }}
                >
                  {"PR"}
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">{"Patricia R."}</div>
                  <div className="text-xs text-foreground/60">{"18 de fevereiro de 2025"}</div>
                </div>
              </div>
              <p className="text-sm text-foreground/80 mb-3 leading-relaxed">
                {
                  "A receita de pão de frigideira me salvou nos dias corridos. Fica pronto em minutos, sem forno e sem sujeira. Não sei mais viver sem."
                }
              </p>
              <img
                src={media21.url}
                alt="Receita"
                className="w-28 h-28 object-cover rounded-xl mb-4"
                width="342"
                height="407"
                loading="lazy"
              />
              <div className="flex gap-2"></div>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-5 border border-foreground/5">
              <div className="text-[var(--brand-orange)] text-sm mb-2">{"★★★★★"}</div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ backgroundColor: "#0ea5e9" }}
                >
                  {"RB"}
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">{"Renata B."}</div>
                  <div className="text-xs text-foreground/60">{"5 de abril de 2025"}</div>
                </div>
              </div>
              <p className="text-sm text-foreground/80 mb-3 leading-relaxed">
                {
                  "As receitas são bem explicadas, com ingredientes fáceis. Fiz o pão integral e o doce sem açúcar e os dois ficaram perfeitos já na primeira tentativa."
                }
              </p>
              <img
                src={media22.url}
                alt="Receita"
                className="w-28 h-28 object-cover rounded-xl mb-4"
                width="463"
                height="438"
                loading="lazy"
              />
              <div className="flex gap-2"></div>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-5 border border-foreground/5">
              <div className="text-[var(--brand-orange)] text-sm mb-2">{"★★★★★"}</div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ backgroundColor: "#db2777" }}
                >
                  {"LC"}
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">{"Larissa C."}</div>
                  <div className="text-xs text-foreground/60">{"21 de março de 2025"}</div>
                </div>
              </div>
              <p className="text-sm text-foreground/80 mb-3 leading-relaxed">
                {
                  "Pão sem glúten sempre foi meu drama. Aqui tem 101 opções diferentes e todas dão certo. Meu marido, que come glúten, prefere esses aos comprados."
                }
              </p>
              <img
                src={media23.url}
                alt="Receita"
                className="w-28 h-28 object-cover rounded-xl mb-4"
                width="767"
                height="519"
                loading="lazy"
              />
              <div className="flex gap-2"></div>
            </div>
          </div>
        </section>
        <section className="py-8 px-4 bg-[var(--brand-cream)]">
          <div className="max-w-3xl mx-auto bg-white rounded-3xl overflow-hidden shadow-xl border border-stone-100">
            <div className="flex flex-col md:flex-row items-center gap-5 p-5 md:p-7">
              <div className="shrink-0 relative">
                <div className="absolute inset-0 bg-[var(--brand-orange)]/10 blur-2xl rounded-full"></div>
                <img
                  src={media24.url}
                  alt="Selo de garantia"
                  className="relative w-24 h-24 md:w-28 md:h-28"
                  width="1024"
                  height="1024"
                  loading="lazy"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 bg-[var(--brand-green)]/10 text-[var(--brand-green)] text-[11px] font-bold px-2.5 py-1 rounded-full mb-2 uppercase tracking-wide">
                  <span>{"🛡️"}</span>
                  {" Risco Zero"}
                </div>
                <h2 className="text-xl md:text-2xl font-black mb-1.5 text-[var(--brand-green)]">
                  {"Garantia Incondicional de 15 Dias"}
                </h2>
                <p className="text-sm md:text-[15px] text-foreground/75 leading-relaxed mb-3">
                  {"Teste as receitas por 15 dias. Se não ficar 100% satisfeito(a), devolvemos "}
                  <span className="font-bold text-[var(--brand-orange)]">
                    {"todo o seu dinheiro"}
                  </span>
                  {", sem perguntas."}
                </p>
                <a
                  className="inline-flex items-center justify-center whitespace-nowrap max-w-full rounded-xl font-extrabold text-white uppercase tracking-tight bg-[var(--reference-6)] hover:bg-[var(--reference-7)] transition-all hover:-translate-y-1 hover:shadow-2xl text-[15px] sm:text-lg md:text-xl px-5 sm:px-7 md:px-12 py-4 sm:py-[18px] md:py-[22px]"
                  href="#offer"
                >
                  {"Quero comprar com segurança"}
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="py-8 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-center font-['Outfit'] font-black text-xl md:text-3xl text-[var(--brand-green)] mb-2 leading-tight">
              {"Como você vai"}{" "}
              <span className="font-['Pacifico'] font-normal text-[var(--reference-2)] text-3xl md:text-5xl inline-block -rotate-2 align-baseline ml-1">
                {"receber"}
              </span>
            </h2>
            <p className="text-center text-foreground/60 text-sm mb-7">
              {"Acesso liberado na hora, do seu jeitinho ✨"}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="group relative bg-linear-to-br from-[var(--brand-cream)] to-white rounded-2xl p-4 text-center shadow-sm border border-stone-100 hover:-translate-y-1 hover:shadow-lg transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white shadow-sm text-2xl mb-2 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  {"📱"}
                </div>
                <h3 className="font-black text-[var(--brand-green)] text-sm md:text-base">
                  {"No Celular"}
                </h3>
                <p className="text-[11px] md:text-xs text-foreground/55 mt-0.5">
                  {"Acesse onde estiver"}
                </p>
              </div>
              <div className="group relative bg-linear-to-br from-[var(--brand-cream)] to-white rounded-2xl p-4 text-center shadow-sm border border-stone-100 hover:-translate-y-1 hover:shadow-lg transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white shadow-sm text-2xl mb-2 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  {"💻"}
                </div>
                <h3 className="font-black text-[var(--brand-green)] text-sm md:text-base">
                  {"No Computador"}
                </h3>
                <p className="text-[11px] md:text-xs text-foreground/55 mt-0.5">
                  {"Tela grande pra cozinhar"}
                </p>
              </div>
              <div className="group relative bg-linear-to-br from-[var(--brand-cream)] to-white rounded-2xl p-4 text-center shadow-sm border border-stone-100 hover:-translate-y-1 hover:shadow-lg transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white shadow-sm text-2xl mb-2 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  {"🖨️"}
                </div>
                <h3 className="font-black text-[var(--brand-green)] text-sm md:text-base">
                  {"Para Imprimir"}
                </h3>
                <p className="text-[11px] md:text-xs text-foreground/55 mt-0.5">
                  {"Seu caderno de receitas"}
                </p>
              </div>
              <div className="group relative bg-linear-to-br from-[var(--brand-cream)] to-white rounded-2xl p-4 text-center shadow-sm border border-stone-100 hover:-translate-y-1 hover:shadow-lg transition-all">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white shadow-sm text-2xl mb-2 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  {"⚡"}
                </div>
                <h3 className="font-black text-[var(--brand-green)] text-sm md:text-base">
                  {"Envio Imediato"}
                </h3>
                <p className="text-[11px] md:text-xs text-foreground/55 mt-0.5">
                  {"Liberado em segundos"}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-8 px-4 bg-[var(--brand-cream)]">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-7">
              <div className="inline-flex items-center gap-3 md:gap-5">
                <span className="font-['Pacifico'] text-5xl md:text-7xl text-[var(--reference-2)]/25 leading-none select-none">
                  {"?"}
                </span>
                <div>
                  <span className="block text-[10px] md:text-xs font-['Outfit'] font-bold tracking-[0.35em] uppercase text-[var(--reference-2)] mb-1">
                    {"FAQ"}
                  </span>
                  <h2 className="font-['Outfit'] font-black text-xl md:text-3xl text-[var(--brand-green)] leading-tight whitespace-nowrap">
                    {"Dúvidas"}{" "}
                    <span className="font-['Pacifico'] font-normal text-[var(--reference-2)] text-2xl md:text-4xl inline-block -rotate-2 align-baseline ml-0.5">
                      {"frequentes"}
                    </span>
                  </h2>
                </div>
                <span className="font-['Pacifico'] text-5xl md:text-7xl text-[var(--reference-2)]/25 leading-none select-none">
                  {"?"}
                </span>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 divide-y divide-stone-100 overflow-hidden">
              <div>
                <details className="faq-item">
                  <summary>{"Os pães ficam realmente fofinhos mesmo sem glúten?"}</summary>
                  <p>
                    {
                      "As receitas trazem orientações passo a passo e dicas de preparo. Como farinhas e fornos variam, os resultados podem mudar; siga as medidas e observe a textura da massa."
                    }
                  </p>
                </details>
              </div>
              <div>
                <details className="faq-item">
                  <summary>{"Preciso de farinhas caras ou difíceis de encontrar?"}</summary>
                  <p>
                    {
                      "Não. A maior parte das receitas usa farinhas acessíveis (como arroz, polvilho, aveia sem glúten e fubá) que você encontra em qualquer mercado. O foco é praticidade no dia a dia."
                    }
                  </p>
                </details>
              </div>
              <div>
                <details className="faq-item">
                  <summary>{"Preciso ter forno bom ou batedeira?"}</summary>
                  <p>
                    {
                      "Não. Muitas receitas são de frigideira, liquidificador ou airfryer. Tem opção para todo tipo de cozinha, inclusive quem só tem o básico em casa."
                    }
                  </p>
                </details>
              </div>
              <div>
                <details className="faq-item">
                  <summary>{"Serve para quem tem doença celíaca?"}</summary>
                  <p>
                    {
                      "O caderno orienta o uso de ingredientes identificados como sem glúten e cuidados contra contaminação cruzada. Quem tem doença celíaca deve conferir os rótulos de todos os produtos e seguir a orientação de seu profissional de saúde."
                    }
                  </p>
                </details>
              </div>
              <div>
                <details className="faq-item">
                  <summary>{"Meus filhos e o resto da família vão gostar?"}</summary>
                  <p>
                    {
                      "Vão. Os pães têm sabor de pão de verdade: pão caseiro, pão de queijo, pão para hambúrguer, pão doce. Ninguém sente que é 'receita de dieta'."
                    }
                  </p>
                </details>
              </div>
              <div>
                <details className="faq-item">
                  <summary>{"Nunca fiz pão na vida. Consigo?"}</summary>
                  <p>
                    {
                      "Consegue. Cada receita tem passo a passo direto, ingredientes organizados e dicas para não errar. Foi feito pensando em quem está começando."
                    }
                  </p>
                </details>
              </div>
              <div>
                <details className="faq-item">
                  <summary>{"Como vou receber as receitas?"}</summary>
                  <p>
                    {
                      "Na hora da compra, o acesso é liberado imediatamente no seu e-mail. Você abre pelo celular, computador, tablet ou pode imprimir para levar para a cozinha."
                    }
                  </p>
                </details>
              </div>
              <div>
                <details className="faq-item">
                  <summary>{"E se eu não gostar?"}</summary>
                  <p>
                    {
                      "Você tem 15 dias de garantia incondicional. Se por qualquer motivo não gostar, é só pedir o reembolso dentro do prazo e devolvemos 100% do seu dinheiro."
                    }
                  </p>
                </details>
              </div>
              <div>
                <details className="faq-item">
                  <summary>{"Por quanto tempo tenho acesso?"}</summary>
                  <p>
                    {
                      "O acesso é vitalício. Você paga uma vez e consulta as 101 receitas de pães sem glúten sempre que quiser."
                    }
                  </p>
                </details>
              </div>
            </div>
            <div className="text-center mt-7">
              <a
                className="inline-flex items-center justify-center rounded-xl font-extrabold text-white uppercase tracking-wide bg-[var(--reference-17)] hover:bg-[var(--reference-18)] transition-all hover:-translate-y-1 hover:shadow-2xl text-base md:text-lg px-8 py-5"
                href="#offer"
              >
                {"Ver Oferta"}
              </a>
            </div>
          </div>
        </section>
        <section className="py-12 px-4 bg-white">
          <div className="max-w-4xl mx-auto rounded-3xl border border-stone-200 bg-[var(--brand-cream)] p-7 md:p-10 text-center shadow-sm">
            <div className="text-4xl mb-3">{"📖"}</div>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[var(--brand-orange)] mb-2">{"Material digital"}</p>
            <h2 className="font-['Outfit'] font-black text-2xl md:text-3xl text-[var(--brand-green)] mb-3">
              {"Seu caderno com 101 receitas"}
            </h2>
            <p className="max-w-2xl mx-auto text-sm md:text-base text-foreground/70 leading-relaxed mb-6">
              {"Consulte as receitas organizadas em um caderno digital. Você pode abrir no celular ou computador e, se preferir, imprimir ou salvar uma cópia em PDF."}
            </p>
            <a
              className="inline-flex items-center justify-center rounded-xl font-extrabold text-white uppercase tracking-wide bg-[var(--reference-6)] hover:bg-[var(--reference-7)] transition-all hover:-translate-y-1 hover:shadow-xl text-sm md:text-base px-7 py-4"
              href="/ebook-101-receitas.html"
              target="_blank"
              rel="noreferrer"
            >
              {"ABRIR EBOOK"}
            </a>
            <p className="text-xs text-foreground/50 mt-3">{"Dentro do caderno, use a opção Imprimir / Salvar em PDF."}</p>
          </div>
        </section>
        <footer className="bg-[var(--brand-green-deep)] text-white/80 py-10 px-4 text-center">
          <p className="font-bold text-white mb-2">{"101 Pães Sem Glúten · Chef Marina"}</p>
          <p className="text-sm">
            {"© "}
            {"2026"}
            {" Todos os direitos reservados."}
          </p>
          <p className="text-xs mt-3 text-white/60">
            {"Pagamento pela Cakto."}
          </p>
        </footer>
      </div>
    </main>
  );
}
