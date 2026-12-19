import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import fonte from "@/assets/archivo.woff2.asset.json";
import foto from "@/assets/jhon-riveiro.webp.asset.json";
import kit from "@/assets/kit-trader.webp.asset.json";
import { BIO, linkValido, type RedeId } from "@/lib/bio";

const TITULO = "Jhon Riveiro";
const DESCRICAO = "Ex-empacotador, ex-vendedor de fruta e hoje trader. Conheça o Kit Trader.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      { name: "theme-color", content: "#050b18" },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", href: fonte.url, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
    ],
  }),
  component: Index,
});

const FONTE_CSS = `@font-face{font-family:Archivo;src:url(${fonte.url}) format("woff2");font-weight:100 900;font-display:swap}`;

function Botao({ href, children }: { href: string; children: ReactNode }) {
  if (linkValido(href)) {
    return (
      <a className="bt" href={href}>
        {children}
      </a>
    );
  }
  return (
    <a className="bt" role="link" aria-disabled="true">
      Em breve
    </a>
  );
}

const REDES: { id: RedeId; titulo: string; icone: ReactNode }[] = [
  {
    id: "instagram",
    titulo: "Instagram",
    icone: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r=".6" />
      </>
    ),
  },
  {
    id: "tiktok",
    titulo: "TikTok",
    icone: <path d="M14 3v12.500a3.800 3.800 0 1 1-3.800-3.800M14 3c.3 2.800 2.200 4.700 5 5" />,
  },
  {
    id: "youtube",
    titulo: "YouTube",
    icone: (
      <>
        <rect x="2.5" y="5" width="19" height="14" rx="3.5" />
        <path d="m10 9 5 3-5 3z" />
      </>
    ),
  },
  {
    id: "facebook",
    titulo: "Facebook",
    icone: (
      <path d="M14.500 21v-8h2.700l.5-3.300h-3.200V7.800c0-1 .4-1.700 1.800-1.700h1.500V3.200C17.300 3.100 16.600 3 15.700 3 13.100 3 11.300 4.500 11.300 7.400v2.300H8.500V13h2.800v8" />
    ),
  },
];

function Index() {
  const redes = REDES.filter((r) => linkValido(BIO.redes[r.id].link));

  return (
    <div className="bio">
      <style>{FONTE_CSS}</style>
      <main>
        <header className="topo">
          <div className="foto">
            <img
              src={foto.url}
              width={420}
              height={420}
              fetchPriority="high"
              alt="Jhon Riveiro de braços cruzados, encostado no carro."
            />
          </div>
          <h1>Jhon Riveiro</h1>
          <p>
            Ex-empacotador, ex-vendedor de fruta
            <br />e hoje <b>trader</b>
          </p>
          <span className="selo">Da feira para o gráfico</span>
        </header>

        {linkValido(BIO.corretora) && (
          <section className="comece">
            <div>
              <h2>Comece por aqui</h2>
              <div className="cartao">
                <div className="linha">
                  <span className="ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m3 16 6-6 4 4 8-8M15 6h6v6" />
                    </svg>
                  </span>
                  <div>
                    <h2>
                      Crie sua conta na corretora
                      {BIO.nomeCorretora ? ` ${BIO.nomeCorretora}` : ""}
                    </h2>
                    <p>
                      Abra a conta pelo meu link e comece na conta de treino, sem usar dinheiro.
                    </p>
                  </div>
                </div>
                <Botao href={BIO.corretora}>Abrir conta na corretora</Botao>
                <p className="ind">Link de indicação. Posso receber comissão pelo cadastro.</p>
              </div>
            </div>
          </section>
        )}

        <section className="cartao kit">
          <div className="kt">
            <img src={kit.url} width={900} height={510} alt="Kit Trader" />
            <div>
              <h2>Kit Trader completo</h2>
              <p className="preco">
                <small>R$</small> <span>{BIO.preco}</span>
              </p>
              <p className="vit">Acesso vitalício</p>
            </div>
          </div>
          <Botao href={BIO.kit}>Quero o Kit Trader</Botao>
        </section>

        {redes.length > 0 && (
          <nav className="redes" aria-label="Redes sociais">
            {redes.map((r) => (
              <a
                key={r.id}
                className={`cartao rede ${r.id}`}
                href={BIO.redes[r.id].link}
                target="_blank"
                rel="noopener"
              >
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {r.icone}
                  </svg>
                </span>
                <b>{r.titulo}</b>
                <span>{BIO.redes[r.id].nome}</span>
              </a>
            ))}
          </nav>
        )}
      </main>
      <footer>
        <p>© 2026 Kit Trader. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
