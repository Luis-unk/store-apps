/* Edite só este arquivo para mudar a store.

   Para adicionar um app, copie um bloco de APPS e troque os campos:
   nome, descricao   textos do card
   plataforma        "Android", "Web", "Windows", "VS Code"... (vira filtro sozinho)
   versao, data      versao é opcional; data é AAAA-MM-DD
   selo              opcional, ex.: "Beta" ou "Novo"
   preco             0 = grátis; número = valor em reais
   icone, imagem     arquivos em assets/img (imagem em 960x600)
   acoes             botões: o primeiro é o principal; baixar: true = download direto
   instalar          passos da seção "Como instalar" */

const PERFIL = {
  nome: "Luis",
  marca: "luis",
  instagram: "https://www.instagram.com/luislipe2/",
  github: "https://github.com/Luis-unk"
};

const APPS = [
  {
    nome: "Flowe",
    descricao: "Finanças pessoais no celular: carteiras, cartões, investimentos e metas em um só lugar.",
    plataforma: "Android",
    data: "2026-12-20",
    selo: "Beta",
    preco: 0,
    icone: "assets/img/flowe.png",
    imagem: "assets/img/tela-flowe.png",
    alt: "Tela inicial do Flowe com saldo, entradas, saídas e uma meta",
    acoes: [
      { rotulo: "Google Play", url: "https://play.google.com/apps/testing/br.com.flowegestaofinanceira" }
    ],
    instalar: [
      "Abra o link do Google Play com o Gmail da sua Play Store e ative o teste.",
      "Instale o Flowe e entre com sua conta Google."
    ]
  },
  {
    nome: "Kraki",
    descricao: "Uma dock para Windows com pesquisa, apps fixados, suas IAs e um kraken de estimação.",
    plataforma: "Windows",
    versao: "0.5.3",
    data: "2026-12-25",
    preco: 0,
    icone: "assets/img/kraki.svg",
    imagem: "assets/img/tela-kraki.png",
    alt: "O mascote Kraki acima de um trecho da dock",
    acoes: [
      { rotulo: "Baixar", url: "https://github.com/Luis-unk/kraki-releases/releases/download/v0.5.3/Kraki_0.5.3_x64-setup.exe", baixar: true }
    ],
    instalar: [
      "Baixe e abra o instalador (3,7 MB).",
      "Se o Windows mostrar um aviso de editor desconhecido, é porque o instalador ainda não tem assinatura digital. Em Mais informações, escolha Executar assim mesmo.",
      "Abra o Kraki. Alt+Espaço chama a pesquisa."
    ]
  }
];
