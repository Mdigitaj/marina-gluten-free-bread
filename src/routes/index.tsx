import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

const basicCheckout = "https://pay.cakto.com.br/utfb3vi_1573580";
const completeCheckout = "https://pay.cakto.com.br/ssiwyxg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pão de Casa, Sem Glúten | Chef Marina" },
      { name: "description", content: "Receitas e materiais digitais de pães sem glúten da Chef Marina." },
      { property: "og:title", content: "Pão de Casa, Sem Glúten" },
      { property: "og:description", content: "Descubra novas ideias para preparar pães sem glúten em casa." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const breads = [
  { name: "Pão artesanal", image: "https://images.unsplash.com/photo-1691862331504-827800118165?auto=format&fit=crop&w=900&q=85", fallback: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85" },
  { name: "Cesta de pães frescos", image: "https://images.unsplash.com/photo-1698793070057-0b5bc7ef021c?auto=format&fit=crop&w=900&q=85", fallback: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=85" },
  { name: "Baguetes tradicionais", image: "https://images.unsplash.com/photo-1705680827676-ea4a49bc6ecb?auto=format&fit=crop&w=900&q=85", fallback: "https://images.unsplash.com/photo-1608198093002-ad4e005484f1?auto=format&fit=crop&w=900&q=85" },
  { name: "Pão rústico de fermentação natural", image: "https://images.unsplash.com/photo-1767065888075-59d3bf3f02d1?auto=format&fit=crop&w=900&q=85", fallback: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=900&q=85" },
  { name: "Pão artesanal decorado", image: "https://images.unsplash.com/photo-1780644804493-6ac6238e7ecf?auto=format&fit=crop&w=900&q=85", fallback: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=900&q=85" },
];

const testimonials = [
  { name: "Maria Eduarda Santos", text: "Meninas, estou apaixonada! 😍 As receitas são muito bem explicadas e consegui fazer meu primeiro pão sem glúten sem dificuldade. Ficou uma delícia!" },
  { name: "Juliana Oliveira", text: "Recebi tudo certinho! ❤️ O material é muito completo, tem receitas para vários momentos e estou adorando testar uma diferente a cada semana." },
  { name: "Fernanda Costa", text: "Eu sempre tinha dificuldade para encontrar receitas de pães sem glúten que realmente dessem certo. Estou muito satisfeita com o conteúdo! 🥰" },
  { name: "Camila Rodrigues", text: "Valeu muito a pena! Tem bastante variedade de receitas e as explicações são fáceis de acompanhar. Já fiz duas e minha família adorou! 😍" },
  { name: "Patrícia Almeida", text: "Adorei a organização do material! Tudo separadinho e muito fácil de encontrar. Já estou colocando várias receitas em prática. ❤️" },
  { name: "Renata Ferreira", text: "Simplesmente maravilhoso! 😍 Finalmente encontrei um material com tantas opções de pães sem glúten. Estou muito feliz com minha compra!" },
];

const questions = [
  { q: "Como recebo o material?", a: "Após a confirmação do pagamento, as instruções de acesso são enviadas pela plataforma de compra." },
  { q: "Posso abrir pelo celular?", a: "Sim. O material digital pode ser consultado em dispositivos compatíveis com leitura de PDF." },
  { q: "Qual é a diferença entre os planos?", a: "O plano de R$ 14,90 inclui o caderno com 101 receitas. O plano de R$ 21,90 reúne os materiais adicionais e guias descritos nesta página." },
  { q: "As receitas são adequadas para pessoas com doença celíaca?", a: "Confira sempre os rótulos e a certificação dos ingredientes. Para pessoas com doença celíaca, é essencial evitar contaminação cruzada durante o preparo." },
  { q: "Como funciona o acesso depois da compra?", a: "Depois que o pagamento for confirmado, a plataforma apresenta as instruções para acessar os materiais digitais." },
  { q: "Por quanto tempo posso acessar os arquivos?", a: "Os arquivos digitais ficam disponíveis conforme as condições de acesso informadas na área de membros e na plataforma de pagamento." },
  { q: "Preciso ter experiência com panificação?", a: "Não é necessário ser profissional. Leia cada receita com atenção e siga as orientações e medidas indicadas no material." },
  { q: "Posso imprimir as receitas?", a: "Sim. Como os materiais são disponibilizados em PDF, você pode imprimir as páginas que desejar para consultar durante o preparo." },
  { q: "O que está incluído no plano premium?", a: "Além do caderno principal, o plano premium inclui 200 receitas premium, pães artesanais, doces e especiais, pães rápidos e os três guias bônus listados na oferta." },
  { q: "Como solicito o reembolso?", a: "Você pode solicitar o cancelamento dentro do prazo legal de 7 dias, observando as orientações da plataforma onde realizou a compra. Guarde os dados do pedido para facilitar o atendimento." },
];

function Index() {
  const [remaining, setRemaining] = useState({ hours: "00", minutes: "00", seconds: "00" });
  const breadTrack = useRef<HTMLDivElement>(null);
  const reviewTrack = useRef<HTMLDivElement>(null);
  const scrollTrack = (track: React.RefObject<HTMLDivElement | null>, direction: number) => {
    track.current?.scrollBy({ left: direction * Math.min(track.current.clientWidth * 0.8, 520), behavior: "smooth" });
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      [breadTrack, reviewTrack].forEach((track) => {
        const el = track.current;
        if (!el) return;
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 12;
        const step = Math.max(260, el.clientWidth * 0.72);
        el.scrollTo({ left: atEnd ? 0 : Math.min(el.scrollLeft + step, el.scrollWidth - el.clientWidth), behavior: "smooth" });
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const ms = Math.max(0, end.getTime() - now.getTime());
      setRemaining({
        hours: String(Math.floor(ms / 3600000)).padStart(2, "0"),
        minutes: String(Math.floor((ms % 3600000) / 60000)).padStart(2, "0"),
        seconds: String(Math.floor((ms % 60000) / 1000)).padStart(2, "0"),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf1] text-[#253b32]">
      <div className="sticky top-0 z-50 bg-[#6f2030] px-3 py-2.5 text-center text-white shadow-lg">
        <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#ffeded] sm:text-xs">CONDIÇÃO ESPECIAL — TERMINA HOJE, {new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}</p>
        <div className="mt-1 flex items-center justify-center gap-2 text-xs font-bold sm:gap-3 sm:text-sm">
          <span>Termina em</span>
          {[remaining.hours, remaining.minutes, remaining.seconds].map((value, i) => (
            <span key={i} className="rounded-md bg-white/15 px-2 py-1 font-mono text-base tabular-nums sm:text-lg">{value}</span>
          ))}
          <span className="text-[10px] text-[#f5d6a5]">H : M : S</span>
        </div>
      </div>

      <section className="relative isolate overflow-hidden px-4 pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div className="absolute -left-24 top-0 -z-10 h-80 w-80 rounded-full bg-[#f1d6ad]/60 blur-3xl" />
        <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#c9d8b9]/60 blur-3xl" />
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <span className="inline-flex rounded-full border border-[#d6c39e] bg-white/80 px-4 py-2 text-[10px] font-black uppercase tracking-[.2em] text-[#a65e3e] sm:text-xs">Receitas para fazer em casa</span>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">Seu pão favorito, <span className="font-serif italic text-[#b96742]">sem glúten.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#647268] sm:text-lg">Descubra novas possibilidades para o café da manhã e para todos os momentos. Uma coleção digital de receitas da Chef Marina para consultar quando quiser.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="#planos" className="rounded-full bg-[#b96742] px-7 py-4 text-sm font-black text-white shadow-xl shadow-[#b96742]/25 transition hover:-translate-y-1 hover:bg-[#985338]">QUERO CONHECER</a>
            <span className="text-sm font-bold text-[#647268]">A partir de R$ 14,90</span>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs font-semibold text-[#65766b]"><span>✓ Material digital</span><span>✓ Consulte no celular</span><span>✓ Receitas em PDF</span></div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f5e5ce] px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-black uppercase tracking-[.22em] text-[#a65e3e]">Conheça quem inspira suas receitas</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#57212a] sm:text-4xl">Um carinho especial em cada receita</h2>
          </div>
          <div className="grid items-center gap-4 sm:grid-cols-[1fr_1.15fr_1fr] sm:gap-7">
            <figure className="group relative mx-auto w-full max-w-[300px] overflow-hidden rounded-[1.6rem] border-[6px] border-white bg-white shadow-xl sm:max-w-none sm:rotate-[-2deg]">
              <img src="https://www.heinens.com/content/uploads/2020/02/Artisan-Breads-600x400-1.png" alt="Cesta com pães artesanais variados" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[300px]" />
              <figcaption className="bg-white px-4 py-3 text-center font-serif text-lg font-bold text-[#57212a]">Pães artesanais</figcaption>
            </figure>
            <div className="relative order-first mx-auto flex h-[330px] w-full max-w-[340px] items-end justify-center overflow-hidden rounded-[1.8rem] border-[5px] border-white bg-gradient-to-b from-[#f8dcb7] via-[#e9c59c] to-[#a86d4d] shadow-2xl sm:order-none sm:h-[420px] sm:max-w-[390px]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,_#fff5df_0%,_transparent_45%)]" />
              <img src="/chef-marina.jpg.jpg" alt="Chef Marina" className="relative z-10 max-h-full max-w-full object-contain object-bottom drop-shadow-2xl" onError={(event) => { event.currentTarget.style.display = "none"; }} />
              <span className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1d382e]/95 px-5 py-2.5 text-xs font-black text-white shadow-lg">Chef Marina ♥</span>
            </div>
            <figure className="group relative mx-auto w-full max-w-[300px] overflow-hidden rounded-[1.6rem] border-[6px] border-white bg-white shadow-xl sm:max-w-none sm:rotate-[2deg]">
              <img src="https://pandorcakes.com/cdn/shop/files/Thumbnail_Category_1400x1400px_-_Breads_3.jpg?v=1754273193&width=1400" alt="Seleção de baguetes e pães rústicos sobre a mesa" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[300px]" />
              <figcaption className="bg-white px-4 py-3 text-center font-serif text-lg font-bold text-[#57212a]">Pães fresquinhos</figcaption>
            </figure>
          </div>
          <div className="mx-auto mt-10 max-w-3xl">
            <div className="relative overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-[#17382f] via-[#245342] to-[#102b24] p-5 shadow-2xl sm:p-7">
              <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-[#e8c99e]/20" />
              <div className="pointer-events-none absolute -right-5 -top-9 h-40 w-40 rounded-full border border-[#e8c99e]/20" />
              <div className="relative flex items-center gap-5 sm:gap-8">
                <div className="w-[112px] shrink-0 -rotate-3 rounded-md border border-[#f4d9a8] bg-gradient-to-br from-[#fff3d8] via-[#f0d7ad] to-[#d5a96d] p-2 shadow-[8px_10px_18px_rgba(0,0,0,.35)] sm:w-[150px]">
                  <div className="flex aspect-[3/4] flex-col items-center justify-between border border-[#9d6a38]/60 px-2 py-3 text-center">
                    <span className="text-[7px] font-black uppercase tracking-[.22em] text-[#80502b] sm:text-[9px]">Coleção especial</span>
                    <div><p className="font-serif text-4xl font-black leading-none text-[#61391f] sm:text-5xl">101</p><p className="mt-1 font-serif text-xl font-black leading-none text-[#61391f] sm:text-2xl">PÃES</p><p className="mt-1 text-[8px] font-black uppercase tracking-[.18em] text-[#80502b] sm:text-[9px]">sem glúten</p></div>
                    <div className="h-px w-10 bg-[#a77a48]" />
                    <span className="font-serif text-[8px] italic text-[#80502b] sm:text-[10px]">Receitas para sua casa</span>
                  </div>
                </div>
                <div className="min-w-0 text-left text-white">
                  <p className="text-[9px] font-black uppercase tracking-[.24em] text-[#edc98e] sm:text-xs">Seu novo caderno de receitas</p>
                  <h3 className="mt-2 font-serif text-2xl font-bold leading-tight sm:text-4xl">101 Pães sem Glúten</h3>
                  <p className="mt-2 text-xs leading-5 text-white/75 sm:mt-3 sm:text-sm sm:leading-6">Uma coleção para descobrir novos sabores, variar o café da manhã e trazer mais ideias para sua cozinha.</p>
                  <a href="#planos" className="mt-4 inline-flex rounded-full bg-[#e8bd83] px-4 py-2.5 text-[10px] font-black text-[#17382f] transition hover:bg-white sm:text-xs">QUERO CONHECER</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1d382e] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-xs font-black uppercase tracking-[.25em] text-[#e9bd83]">Um mundo de possibilidades</p>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">Inspire-se para o próximo pão</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">Explore ideias, formatos e combinações para deixar sua mesa ainda mais especial.</p>
        </div>
        <div className="relative mx-auto mt-9 max-w-6xl px-12">
          <button type="button" aria-label="Ver pães anteriores" onClick={() => scrollTrack(breadTrack, -1)} className="absolute left-1 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#e9bd83] text-xl font-black text-[#1d382e] shadow-lg transition hover:scale-110 sm:h-11 sm:w-11">‹</button>
          <div ref={breadTrack} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {breads.map((bread) => (
              <article key={bread.name} className="w-[78vw] max-w-80 shrink-0 snap-start overflow-hidden rounded-2xl bg-white text-[#253b32] shadow-xl">
                <img src={bread.image} alt={bread.name} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = bread.fallback; }} className="h-48 w-full object-cover sm:h-56" />
                <p className="px-4 py-3 font-serif text-lg font-bold">{bread.name}</p>
              </article>
            ))}
          </div>
          <button type="button" aria-label="Ver próximos pães" onClick={() => scrollTrack(breadTrack, 1)} className="absolute right-1 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#e9bd83] text-xl font-black text-[#1d382e] shadow-lg transition hover:scale-110 sm:h-11 sm:w-11">›</button>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-2xl text-center"><p className="text-xs font-black uppercase tracking-[.22em] text-[#b96742]">Feito para sua rotina</p><h2 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">Mais praticidade na cozinha</h2></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[["📖","Tudo organizado","Consulte suas receitas em PDF sempre que quiser."],["🥣","Novas combinações","Explore ideias diferentes para variar o cardápio."],["🏡","Na sua rotina","Abra o material no celular, tablet ou computador."],["🖨️","Para imprimir","Escolha suas receitas favoritas e imprima se desejar."]].map(([icon,title,desc]) => <article key={title} className="rounded-3xl border border-[#eee4d3] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><span className="text-4xl">{icon}</span><h3 className="mt-4 text-lg font-black">{title}</h3><p className="mt-2 text-sm leading-6 text-[#718075]">{desc}</p></article>)}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#fff0df] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[.22em] text-[#a52d3b]">❤️ Opiniões de quem já recebeu</p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#57212a] sm:text-5xl">O que nossas clientes estão dizendo</h2>
            <p className="mt-4 text-sm leading-7 text-[#795d54]">Veja algumas experiências compartilhadas por quem já adquiriu o material da Chef Marina.</p>
          </div>
        </div>
        <div className="relative mx-auto mt-9 max-w-6xl px-12">
          <button type="button" aria-label="Ver depoimentos anteriores" onClick={() => scrollTrack(reviewTrack, -1)} className="absolute left-1 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#b96742] text-xl font-black text-white shadow-lg transition hover:scale-110 sm:h-11 sm:w-11">‹</button>
          <div ref={reviewTrack} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {testimonials.map((review) => (
              <article key={review.name} className="flex w-[78vw] max-w-[340px] shrink-0 snap-start flex-col rounded-3xl border border-[#f0d2bd] bg-white p-6 shadow-lg">
                <div className="text-xl tracking-[.15em] text-[#e6a23c]" aria-label="5 de 5 estrelas">★★★★★</div>
                <p className="mt-4 flex-1 text-sm leading-7 text-[#654d47]">“{review.text}”</p>
                <div className="mt-5 border-t border-[#f3e7dc] pt-4">
                  <p className="font-black text-[#57212a]">{review.name}</p>
                  <p className="mt-1 text-xs font-semibold text-[#b96742]">Cliente · ★★★★★</p>
                </div>
              </article>
            ))}
          </div>
          <button type="button" aria-label="Ver próximos depoimentos" onClick={() => scrollTrack(reviewTrack, 1)} className="absolute right-1 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#b96742] text-xl font-black text-white shadow-lg transition hover:scale-110 sm:h-11 sm:w-11">›</button>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[.22em] text-[#b96742]">Conheça o material</p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">Mais praticidade na hora de preparar</h2>
            <p className="mt-4 text-sm leading-7 text-[#718075]">Uma coleção digital pensada para ajudar você a explorar novas receitas e organizar suas ideias na cozinha.</p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {[
              { icon: "📖", title: "Receitas explicadas", text: "Conteúdo organizado em PDF para acompanhar o preparo com mais facilidade." },
              { icon: "🥖", title: "Mais variedade", text: "Ideias de pães para experimentar em diferentes momentos do dia." },
              { icon: "📱", title: "Acesso prático", text: "Consulte os materiais pelo celular, tablet ou computador." },
            ].map((item) => (
              <article key={item.title} className="rounded-3xl border border-[#eee4d3] bg-[#fffaf1] p-6 shadow-sm">
                <span className="text-3xl">{item.icon}</span>
                <h3 className="mt-4 font-serif text-xl font-bold text-[#1d382e]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#647268]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fff0df] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[.22em] text-[#a52d3b]">Conheça a Chef Marina</p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#57212a] sm:text-5xl">Receitas para deixar sua cozinha mais gostosa</h2>
            <p className="mt-4 text-sm leading-7 text-[#795d54]">Um material digital para consultar no seu ritmo, descobrir novas combinações e preparar pães em casa.</p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            <article className="rounded-3xl border border-[#f0d2bd] bg-white p-6 text-center shadow-sm"><div className="text-4xl">🥖</div><h3 className="mt-3 font-black text-[#57212a]">101 receitas</h3><p className="mt-2 text-sm leading-6 text-[#795d54]">O caderno principal para variar seus pães sem glúten.</p></article>
            <article className="rounded-3xl border border-[#f0d2bd] bg-white p-6 text-center shadow-sm"><div className="text-4xl">📚</div><h3 className="mt-3 font-black text-[#57212a]">Conteúdo organizado</h3><p className="mt-2 text-sm leading-6 text-[#795d54]">Materiais em PDF para consultar e imprimir quando quiser.</p></article>
            <article className="rounded-3xl border border-[#f0d2bd] bg-white p-6 text-center shadow-sm"><div className="text-4xl">🎁</div><h3 className="mt-3 font-black text-[#57212a]">Mais no Premium</h3><p className="mt-2 text-sm leading-6 text-[#795d54]">Guias e coleções extras para ampliar suas opções.</p></article>
          </div>
        </div>
      </section>

      <section id="planos" className="scroll-mt-20 bg-[#f1e8d8] px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center"><p className="text-xs font-black uppercase tracking-[.22em] text-[#a65e3e]">Escolha sua coleção</p><h2 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">Qual combina com você?</h2><p className="mt-4 text-sm text-[#718075]">Escolha o conteúdo que deseja levar para sua cozinha.</p></div>
          <div className="grid grid-cols-2 items-stretch gap-2 sm:gap-6">
            <article className="flex min-w-0 flex-col rounded-2xl border border-[#ded3c1] bg-white p-2.5 shadow-lg sm:rounded-3xl sm:p-7">
              <p className="text-center text-[10px] font-black uppercase tracking-widest text-[#a65e3e] sm:text-xs">Plano essencial</p><h3 className="mt-4 text-center text-sm font-black leading-tight sm:text-2xl">101 Pães sem Glúten</h3><p className="mt-3 text-center text-[10px] leading-4 text-[#718075] sm:text-sm">O caderno principal para começar.</p>
              <ul className="my-4 space-y-2 text-[10px] leading-4 sm:my-6 sm:space-y-3 sm:text-sm sm:leading-5"><li>✓ 101 receitas em PDF</li><li>✓ Acesso digital</li><li>✓ Celular e computador</li></ul>
              <div className="mt-auto text-center"><p className="text-2xl font-black sm:text-4xl">R$ 14,90</p><a href={basicCheckout} className="mt-3 flex justify-center rounded-xl bg-[#1d382e] px-1 py-3 text-[9px] font-black text-white transition hover:bg-[#345b49] sm:mt-4 sm:px-2 sm:py-4 sm:text-sm">QUERO ESTE PLANO</a></div>
            </article>
            <article className="relative flex min-w-0 flex-col rounded-2xl border-2 border-[#b96742] bg-[#fffaf1] p-2.5 shadow-xl shadow-[#b96742]/15 sm:rounded-3xl sm:p-7">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#b96742] px-3 py-1 text-[9px] font-black uppercase text-white sm:text-xs">Coleção completa</span><p className="mt-2 text-center text-[10px] font-black uppercase tracking-widest text-[#a65e3e] sm:text-xs">Plano premium</p><h3 className="mt-4 text-center text-lg font-black sm:text-2xl">Coleção Premium</h3><p className="mt-3 text-center text-xs leading-5 text-[#718075] sm:text-sm">Mais cadernos e guias para explorar.</p>
              <ul className="my-6 space-y-3 text-xs leading-5 sm:text-sm"><li>✓ 200 receitas premium</li><li>✓ Pães artesanais, doces e especiais</li><li>✓ Pães rápidos e de liquidificador</li></ul>
              <div className="mt-1 rounded-xl border border-[#e9d7bf] bg-white p-2 sm:rounded-2xl sm:p-4">
                <p className="mb-3 text-center text-[10px] font-black uppercase tracking-wider text-[#b96742] sm:text-xs">🎁 Bônus exclusivos inclusos</p>
                <ul className="space-y-2 text-[9px] font-semibold leading-4 sm:text-sm sm:leading-5">
                  <li className="flex gap-2"><span>🎁</span><span>Cardápio de 30 Dias com Refeições Leves</span></li>
                  <li className="flex gap-2"><span>🎁</span><span>Guia de Substituições Inteligentes</span></li>
                  <li className="flex gap-2"><span>🎁</span><span>Lista de Compras Essenciais</span></li>
                </ul>
                <p className="mt-3 text-center text-[10px] font-extrabold text-[#287454] sm:text-xs">✓ GRÁTIS AO ESCOLHER A COLEÇÃO PREMIUM</p>
              </div>
              <div className="mt-auto text-center"><p className="text-2xl font-black sm:text-4xl">R$ 21,90</p><a href={completeCheckout} className="mt-3 flex justify-center rounded-xl bg-[#b96742] px-1 py-3 text-[9px] font-black text-white transition hover:bg-[#985338] sm:mt-4 sm:px-2 sm:py-4 sm:text-sm">QUERO A COLEÇÃO</a></div>
            </article>
          </div>
          <p className="mt-6 text-center text-xs text-[#7c8479]">Pagamento processado pela Cakto. Confira os detalhes na página de pagamento.</p>
        </div>
      </section>

      <section className="px-4 py-14 sm:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-[2rem] border border-[#d8e5d8] bg-[#f2f8ef] p-6 text-center sm:flex-row sm:p-9 sm:text-left">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-[5px] border-[#2f7656] bg-white text-3xl shadow-md">🛡️</div>
          <div>
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#2f7656]">Compra com tranquilidade</p>
            <h2 className="mt-2 font-serif text-2xl font-black sm:text-3xl">7 dias para exercer seu direito de arrependimento</h2>
            <p className="mt-3 text-sm leading-7 text-[#647268]">Nas compras realizadas pela internet, o Código de Defesa do Consumidor prevê o prazo legal de 7 dias, contado conforme a legislação, para solicitar o cancelamento. Consulte as condições e o procedimento diretamente com a plataforma de pagamento.</p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16"><div className="mx-auto max-w-3xl"><div className="text-center"><p className="text-xs font-black uppercase tracking-widest text-[#b96742]">Dúvidas frequentes</p><h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Tudo o que você precisa saber</h2></div><div className="mt-8 space-y-3">{questions.map(item => <details key={item.q} className="group rounded-2xl border border-[#eee4d3] bg-white px-5 py-4 shadow-sm"><summary className="cursor-pointer list-none pr-5 font-bold">{item.q}<span className="float-right text-[#b96742] transition group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-[#718075]">{item.a}</p></details>)}</div></div></section>
      <footer className="bg-[#4f1825] px-4 py-10 text-center text-white"><p className="font-serif text-2xl font-bold">Pão de Casa, Sem Glúten</p><p className="mt-2 text-xs text-white/60">Materiais digitais da Chef Marina</p><p className="mx-auto mt-5 max-w-2xl text-[11px] leading-5 text-white/50">Este produto é um material digital de receitas. Resultados podem variar conforme ingredientes, equipamentos e técnicas. Verifique rótulos e evite contaminação cruzada quando necessário.</p><p className="mt-5 text-[11px] text-white/40">© {new Date().getFullYear()} · Todos os direitos reservados.</p></footer>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        html { scroll-behavior: smooth; }
        @media (max-width: 380px) { h1 { font-size: 2.15rem; } }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; scroll-behavior: auto !important; } }
      `}</style>
    </main>
  );
}
