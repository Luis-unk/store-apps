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
      { rotulo: "1. Entrar no grupo", url: "https://groups.google.com/g/flowe-app-beta" },
      { rotulo: "2. Google Play", url: "https://play.google.com/apps/testing/br.com.flowegestaofinanceira" }
    ],
    instalar: [
      "Entre no grupo do beta com o mesmo Gmail da sua Play Store.",
      "Abra o link do Google Play e ative o teste.",
      "Instale o Flowe e entre com sua conta Google."
    ]
  },
  {
    nome: "Flowe Hub",
    descricao: "O Flowe no navegador. Mesma conta e mesmos dados do app, com espaço de tela grande.",
    plataforma: "Web",
    data: "2026-12-25",
    selo: "Novo",
    preco: 0,
    icone: "assets/img/flowe.png",
    imagem: "assets/img/tela-hub.png",
    alt: "Início do Flowe Hub com saldo, gráfico dos meses e carteiras",
    acoes: [
      { rotulo: "Abrir o Hub", url: "https://hub.flowegestaofinanceira.com.br" }
    ],
    instalar: [
      "Abra o Hub no navegador. Não precisa instalar nada.",
      "Entre com a mesma conta Google do Flowe.",
      "No iPhone, use Compartilhar e depois Adicionar à Tela de Início."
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
