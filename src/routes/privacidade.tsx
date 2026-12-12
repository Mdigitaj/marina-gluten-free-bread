import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacidade")({
  head: () => ({ meta: [
    { title: "Privacidade · Chef Marina" },
    { name: "description", content: "Informações sobre visitas, publicidade e escolhas de privacidade no site Chef Marina." },
    { property: "og:title", content: "Privacidade · Chef Marina" },
    { property: "og:description", content: "Saiba como desativar o rastreamento publicitário." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-6 py-12 text-foreground">
      <h1 className="text-3xl font-bold">Privacidade</h1>
      <p>O site Chef Marina usa o Meta Pixel para medir visitas à página de ofertas e a eficácia de anúncios, e para apoiar públicos de publicidade e remarketing na Meta (Facebook e Instagram).</p>
      <p>Quando permitido, o pixel compartilha com a Meta a visita, o endereço da página e informações técnicas da conexão, como endereço IP e navegador, e pode usar cookies publicitários. Não enviamos dados de formulários nem eventos de compra por esta instalação.</p>
      <p>Sem uma autorização publicitária válida, o pixel fica desligado na União Europeia e Espaço Econômico Europeu, Reino Unido, Suíça, Canadá e quando a localização não pode ser confirmada. Em outras regiões, pode funcionar automaticamente, respeitando recusas e o sinal de privacidade do navegador.</p>
      <p>Você pode aceitar, recusar ou alterar suas escolhas em “Configurações de cookies” no fim de qualquer página. Essa recusa é guardada neste navegador e aplicada também às outras abas do site. O pixel não envia visitas bloqueadas posteriormente.</p>
      <p>A hospedagem Lovable também fornece medição de visitas e interações e pode usar cookies necessários ao funcionamento do site.</p>
      <p>Saiba mais sobre o tratamento de dados pela Meta na <a className="underline" href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">Política de Privacidade da Meta</a>.</p>
      <Link to="/" className="inline-block underline">Voltar às receitas</Link>
    </main>
  );
}