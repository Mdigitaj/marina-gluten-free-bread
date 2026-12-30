import { createFileRoute } from "@tanstack/react-router";

const basicCheckout = "https://pay.cakto.com.br/utfb3vi_1573580";
const completeCheckout = "https://pay.cakto.com.br/ssiwyxg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pão de Casa, Sem Glúten | Receitas da Chef Marina" },
      {
        name: "description",
        content:
          "Conheça os cadernos digitais de receitas de pães sem glúten da Chef Marina. Escolha seu material e acesse pelo celular ou computador.",
      },
      { property: "og:title", content: "Pão de Casa, Sem Glúten" },
      {
        property: "og:description",
        content: "Cadernos digitais de receitas para preparar pães sem glúten em casa.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const benefits = [
  { icon: "📚", title: "Receitas organizadas", text: "Consulte as receitas em formato digital, sempre que quiser." },
  { icon: "🥣", title: "Ingredientes do dia a dia", text: "Opções variadas para explorar diferentes combinações na cozinha." },
  { icon: "🏡", title: "Feito para sua rotina", text: "Abra o material no celular, tablet ou computador." },
  { icon: "🖨️", title: "Formato para imprimir", text: "Se preferir, você também pode imprimir suas receitas." },
];

const questions = [
  {
    q: "Como recebo o material?",
    a: "Após a confirmação do pagamento, as instruções de acesso são enviadas pela plataforma de compra.",
  },
  {
    q: "Posso abrir pelo celular?",
    a: "Sim. O material digital pode ser consultado em dispositivos compatíveis com leitura de PDF.",
  },
  {
    q: "Qual é a diferença entre os planos?",
    a: "O plano de R$ 14,90 inclui o caderno com 101 receitas. O plano de R$ 21,90 reúne os materiais adicionais e os três guias bônus descritos nesta página.",
  },
  {
    q: "As receitas são adequadas para pessoas com doença celíaca?",
    a: "Confira sempre os rótulos e a certificação dos ingredientes. Para pessoas com doença celíaca, é essencial evitar contaminação cruzada durante o preparo e seguir as orientações de um profissional de saúde.",
  },
];

function Index() {
  return (
    <main className="min-h-screen bg-[#f7f4ec] text-[#203b35]">
      <div className="bg-[#203b35] px-4 py-3 text-center text-xs font-semibold tracking-[0.12em] text-[#f8ead1] sm:text-sm">
        CADERNOS DIGITAIS DE RECEITAS · CHEF MARINA
      </div>

      <section className="relative overflow-hidden px-4 pb-16 pt-14 sm:pb-20 sm:pt-20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#e9b77f]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#a8b9a2]/35 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-[#b7c2ae] bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#597366]">
              Um novo jeito de variar o pão de cada dia
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
              Pão de casa,
              <span className="mt-2 block font-serif font-normal italic text-[#b66d45]">
                sem glúten.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#52645b] sm:text-lg">
              Uma coleção digital de receitas para quem quer preparar pães em casa,
              descobrir novas combinações e ter ideias diferentes para a mesa.
              Conheça os materiais da Chef Marina.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#planos"
                className="inline-flex rounded-full bg-[#b66d45] px-7 py-4 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-[#b66d45]/20 transition hover:-translate-y-0.5 hover:bg-[#985638]"
              >
                Conhecer os planos
              </a>
              <span className="text-sm text-[#65766b]">A partir de R$ 14,90</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#65766b]">
              <span>✓ Material digital</span>
              <span>✓ Acesso após a confirmação</span>
              <span>✓ Consulte em seus dispositivos</span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm">
            <div className="relative rounded-[2rem] bg-[#203b35] p-5 shadow-2xl shadow-[#203b35]/20">
              <div className="rounded-[1.5rem] border border-white/20 bg-[#f0dfc4] px-6 py-9 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#597366]">
                  Caderno de receitas
                </p>
                <div className="my-7 text-7xl" aria-hidden="true">🍞</div>
                <h2 className="font-serif text-3xl font-bold leading-tight text-[#203b35]">
                  Pães sem glúten
                </h2>
                <div className="mx-auto my-5 h-px w-16 bg-[#b66d45]" />
                <p className="text-sm font-semibold tracking-wide text-[#597366]">
                  COLEÇÃO DA CHEF MARINA
                </p>
                <p className="mt-6 text-xs leading-6 text-[#65766b]">
                  Ideias para preparar, compartilhar e aproveitar em casa.
                </p>
              </div>
              <div className="absolute -bottom-4 -right-3 rounded-full bg-[#d9a66f] px-5 py-3 text-sm font-black text-[#203b35] shadow-lg">
                101 receitas
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e4dfd3] bg-white px-4 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b66d45]">Dentro dos cadernos</p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Mais possibilidades na sua cozinha</h2>
            <p className="mt-4 leading-7 text-[#65766b]">
              Materiais digitais pensados para deixar suas ideias de preparo reunidas em um só lugar.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <article key={item.title} className="rounded-2xl border border-[#e8e3d8] bg-[#fbfaf6] p-6">
                <span className="text-3xl" aria-hidden="true">{item.icon}</span>
                <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#65766b]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="scroll-mt-6 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b66d45]">Escolha seu material</p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Do essencial à coleção completa</h2>
            <p className="mt-4 text-sm leading-7 text-[#65766b]">
              Selecione a opção que combina com o conteúdo que deseja receber.
            </p>
          </div>

          <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-6">
            <article className="flex flex-col rounded-2xl border border-[#d9d4c8] bg-white p-3 shadow-sm sm:rounded-3xl sm:p-7">
              <p className="text-center text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#b66d45] sm:text-xs sm:tracking-[0.2em]">
                Plano essencial
              </p>
              <h3 className="mt-4 text-center text-lg font-black leading-tight sm:text-2xl">101 Pães sem Glúten</h3>
              <p className="mt-3 text-center text-xs leading-5 text-[#65766b] sm:text-sm sm:leading-6">
                O caderno principal para começar sua coleção.
              </p>
              <ul className="my-6 space-y-3 text-xs leading-5 sm:text-sm">
                <li>✓ 101 receitas em PDF</li>
                <li>✓ Acesso digital</li>
                <li>✓ Consulta em celular ou computador</li>
              </ul>
              <div className="mt-auto text-center">
                <p className="text-2xl font-black text-[#203b35] sm:text-4xl">R$ 14,90</p>
                <a
                  href={basicCheckout}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#203b35] px-2 py-3 text-xs font-extrabold uppercase text-white transition hover:bg-[#34584d] sm:py-4 sm:text-sm"
                  aria-label="Comprar o plano essencial por R$ 14,90"
                >
                  Quero este plano
                </a>
              </div>
            </article>

            <article className="relative flex flex-col rounded-2xl border-2 border-[#b66d45] bg-[#fffaf2] p-3 shadow-xl shadow-[#b66d45]/10 sm:rounded-3xl sm:p-7">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#b66d45] px-3 py-1 text-[9px] font-black uppercase tracking-wide text-white sm:text-xs">
                Coleção completa
              </span>
              <p className="mt-2 text-center text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#b66d45] sm:text-xs sm:tracking-[0.2em]">
                Plano ampliado
              </p>
              <h3 className="mt-4 text-center text-lg font-black leading-tight sm:text-2xl">Coleção Premium</h3>
              <p className="mt-3 text-center text-xs leading-5 text-[#65766b] sm:text-sm sm:leading-6">
                Mais cadernos e guias para ampliar suas opções.
              </p>
              <ul className="my-6 space-y-3 text-xs leading-5 sm:text-sm">
                <li>✓ 200 receitas premium adicionais</li>
                <li>✓ Pães artesanais, doces e especiais</li>
                <li>✓ Pães rápidos e de liquidificador</li>
                <li>✓ Cardápio de 30 dias</li>
                <li>✓ Guia de substituições</li>
                <li>✓ Lista de compras essenciais</li>
              </ul>
              <div className="mt-auto text-center">
                <p className="text-2xl font-black text-[#203b35] sm:text-4xl">R$ 21,90</p>
                <a
                  href={completeCheckout}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#b66d45] px-2 py-3 text-xs font-extrabold uppercase text-white transition hover:bg-[#985638] sm:py-4 sm:text-sm"
                  aria-label="Comprar a coleção completa por R$ 21,90"
                >
                  Quero a coleção
                </a>
              </div>
            </article>
          </div>
          <p className="mt-6 text-center text-xs leading-6 text-[#7a847b]">
            Pagamento processado pela Cakto. Confira as condições e os detalhes da oferta na página de pagamento.
          </p>
        </div>
      </section>

      <section className="bg-[#e9e5d9] px-4 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b66d45]">Antes de comprar</p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">Dúvidas frequentes</h2>
          </div>
          <div className="mt-8 space-y-3">
            {questions.map((item) => (
              <details key={item.q} className="group rounded-xl border border-[#d7d2c5] bg-white px-5 py-4">
                <summary className="cursor-pointer list-none pr-5 font-bold marker:hidden">
                  {item.q}
                  <span className="float-right text-[#b66d45] transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-[#65766b]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#203b35] px-4 py-9 text-center text-[#e9e5d9]">
        <p className="font-serif text-2xl font-bold">Pão de Casa, Sem Glúten</p>
        <p className="mt-2 text-xs tracking-wide text-[#c5d0c4]">Materiais digitais da Chef Marina</p>
        <p className="mx-auto mt-5 max-w-2xl text-[11px] leading-5 text-[#c5d0c4]">
          Este produto é um material digital de receitas. A experiência e o resultado de cada preparo podem variar conforme os ingredientes, equipamentos e técnicas utilizados. Verifique sempre os rótulos e evite contaminação cruzada quando necessário.
        </p>
        <p className="mt-5 text-[11px] text-[#aebdb0]">© {new Date().getFullYear()} · Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
