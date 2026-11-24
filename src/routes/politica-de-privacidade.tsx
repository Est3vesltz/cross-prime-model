import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, ArrowLeft, Lock } from "lucide-react";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BrandLogo } from "@/components/BrandLogo";
import { DEFAULT_PROFILE, useProfile } from "@/lib/profile";
import { content } from "@/lib/content";

const PRIV = content(DEFAULT_PROFILE).privacy;
const EMAIL = PRIV.email;

export const Route = createFileRoute("/politica-de-privacidade")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: `Política de Privacidade e LGPD | ${DEFAULT_PROFILE.name}` },
      {
        name: "description",
        content:
          "Conheça como seus dados pessoais são tratados neste site e no contato via WhatsApp, em conformidade com a LGPD.",
      },
      {
        property: "og:title",
        content: `Política de Privacidade e LGPD | ${DEFAULT_PROFILE.name}`,
      },
      {
        property: "og:description",
        content:
          "Conheça como seus dados pessoais são tratados neste site e no contato via WhatsApp, em conformidade com a LGPD.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function PrivacyPage() {
  const P = useProfile();
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-background/90 py-4 backdrop-blur-md">
        <div className="container-page flex items-center justify-between">
          <Link
            to="/"
            search={(s) => s}
            className="flex min-w-0 items-center gap-2.5 text-foreground hover:text-primary"
          >
            <BrandLogo />
            <span className="truncate font-display text-base font-semibold">{P.name}</span>
          </Link>
          <Link
            to="/"
            search={(s) => s}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" /> Voltar ao site
          </Link>
        </div>
      </header>

      <main className="section-pad">
        <article className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              <ShieldCheck className="size-3.5" /> Privacidade e proteção de dados
            </span>
            <h1 className="mt-6 font-display text-3xl leading-tight sm:text-4xl">
              Política de Privacidade
            </h1>
            <p className="mt-4 text-muted-foreground">
              Esta página explica como tratamos as informações pessoais coletadas neste site e no
              contato pelo WhatsApp, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei
              nº 13.709/2018).
            </p>
          </div>

          <div className="surface rounded-3xl p-6 sm:p-10">
            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl">
                <Lock className="size-5 text-primary" /> 1. Dados que coletamos
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Quando você preenche o formulário de contato ou envia uma mensagem pelo WhatsApp,
                podemos coletar:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                <li>Nome completo ou como prefere ser chamado(a);</li>
                <li>Número de telefone/WhatsApp;</li>
                <li>{PRIV.dataReason};</li>
                <li>Demandas ou mensagens que você optar por compartilhar.</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl">
                <WhatsAppIcon className="size-5 text-primary" /> 2. Como usamos os dados
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Os dados são utilizados exclusivamente para:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                <li>Entrar em contato e responder sua mensagem;</li>
                {PRIV.uses.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Não utilizamos seus dados para marketing, não enviamos spam e não compartilhamos
                informações com terceiros, exceto quando exigido por lei ou para cumprimento de
                {PRIV.ethics}
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl">3. Base legal para o tratamento</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                O tratamento dos dados pessoais realizado por meio deste site e do WhatsApp baseia-se
                no seu consentimento livre, informado e inequívoco, manifestado ao clicar em
                “Enviar pelo WhatsApp” ou ao iniciar uma conversa diretamente pelo aplicativo. Você
                pode retirar o consentimento a qualquer momento.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl">4. Uso do WhatsApp</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                O formulário de contato apenas organiza as informações e abre uma conversa no WhatsApp
                do seu dispositivo. A partir desse momento, os dados são processados pela Meta
                Plataformas e Tecnologia Ltda., nos termos da{" "}
                <a
                  href="https://www.whatsapp.com/legal/privacy-policy/"
                  target="_blank"
                  rel="noopener"
                  className="text-primary underline underline-offset-2 hover:text-primary-hover"
                >
                  Política de Privacidade do WhatsApp
                </a>
                . Recomendamos que você a leia antes de enviar mensagens sensíveis.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl">5. Segurança</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Informações de saúde que você compartilhar com a equipe (como lesões ou restrições) são usadas apenas para adaptar os treinos e tratadas com sigilo. Adotamos medidas técnicas e administrativas para proteger seus dados
                contra acessos não autorizados, perda ou destruição.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl">6. Retenção e exclusão</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Mantemos seus dados pessoais apenas pelo tempo necessário para os fins descritos
                acima ou para cumprimento de obrigações legais e éticas. Você pode solicitar a
                exclusão dos seus dados a qualquer momento, salvo quando houver obrigação legal de
                manutenção.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl">7. Seus direitos como titular (LGPD)</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                De acordo com a LGPD, você tem direito a:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                <li>Confirmar a existência de tratamento dos seus dados;</li>
                <li>Acessar os dados que mantemos sobre você;</li>
                <li>Corrigir dados incompletos, desatualizados ou incorretos;</li>
                <li>Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários;</li>
                <li>Revogar o consentimento a qualquer momento;</li>
                <li>Solicitar a portabilidade dos dados, quando aplicável.</li>
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-xl">8. Como exercer seus direitos</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Para acessar, corrigir, excluir seus dados ou exercer qualquer direito previsto na
                LGPD, entre em contato pelo e-mail{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-primary underline underline-offset-2 hover:text-primary-hover"
                >
                  {EMAIL}
                </a>{" "}
                ou pelo WhatsApp{" "}
                <a
                  href={`https://wa.me/${P.phoneRaw}?text=${encodeURIComponent("Olá! Gostaria de falar sobre meus dados pessoais.")}`}
                  target="_blank"
                  rel="noopener"
                  className="text-primary underline underline-offset-2 hover:text-primary-hover"
                >
                  {P.phoneDisplay}
                </a>
                . Responderemos em até 15 dias úteis.
              </p>
            </section>

            <section>
              <h2 className="text-xl">9. Alterações nesta política</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Esta Política de Privacidade pode ser atualizada periodicamente. Recomendamos que
                você a consulte sempre que utilizar o site. A data da última atualização está
                indicada abaixo.
              </p>
              <p className="mt-6 text-xs text-muted-foreground">
                Última atualização: 18 de novembro de 2026.
              </p>
            </section>
          </div>
        </article>
      </main>

      <footer className="border-t bg-secondary/60 py-10">
        <div className="mx-auto max-w-3xl px-5 text-center text-sm text-muted-foreground sm:px-8">
          <p>
            © {new Date().getFullYear()} {P.name}. {P.role} — {P.register}.
          </p>
          <p className="mt-2 text-xs">
            Informações em conformidade com a LGPD e as orientações do sistema Confef/CREF.
          </p>
        </div>
      </footer>
    </div>
  );
}
