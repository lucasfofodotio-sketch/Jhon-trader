// EDITE SÓ ESTA PARTE. Cole cada link entre as aspas.
// Link vazio: o botão mostra "Em breve". Rede social vazia: não aparece.
export const BIO = {
  kit: "https://traderderespeito-main.vercel.app", // checkout da Cakto ou o site do Kit Trader
  preco: "15,90",
  corretora: "", // vazio: a parte da corretora não aparece
  nomeCorretora: "", // nome da corretora (opcional)
  redes: {
    instagram: { link: "", nome: "" }, // nome: "@seuperfil"
    tiktok: { link: "", nome: "" },
    youtube: { link: "", nome: "" },
    facebook: { link: "", nome: "" },
  },
};

export type RedeId = keyof typeof BIO.redes;

export const linkValido = (u: string | undefined): u is string => /^https?:\/\//.test(u ?? "");
