/* Edite só este arquivo para mudar a store.

   Para adicionar um app, copie um bloco de APPS e troque os campos:
   nome, descricao   textos do card
   plataforma        "Android", "Web", "Windows", "VS Code"... (vira filtro sozinho)
   versao, data      versao é opcional; data é AAAA-MM-DD
   selo              opcional, ex.: "Beta" ou "Novo"
   preco             0 = grátis; número = valor em reais
   icone, imagem     arquivos em assets/img (imagem em 960x600)
   acoes             botões: o primeiro é o principal; baixar: true = download direto
   instalar          passos da seção "Como instalar"

   Só na página de detalhes (app.html?id=nome-do-app):
   telas             tamanho [largura, altura] e itens [arquivo, descrição]
   sobre             parágrafos
   recursos          [título, explicação]
   novidades         opcional; o que mudou na versão atual
   info, links       linhas extras do quadro Informações: [rótulo, valor] e [rótulo, url] */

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
    ],
    telas: {
      tamanho: [585, 1266],
      itens: [
        ["assets/img/telas/flowe-inicio.png", "Início com saldo, entradas, saídas e meta"],
        ["assets/img/telas/flowe-extrato.png", "Extrato do mês com filtros"],
        ["assets/img/telas/flowe-cartao.png", "Cartão com limite usado e faturas"],
        ["assets/img/telas/flowe-investimentos.png", "Patrimônio e evolução dos investimentos"],
        ["assets/img/telas/flowe-metas.png", "Lista de metas com o progresso de cada uma"],
        ["assets/img/telas/flowe-relatorios.png", "Relatórios com gastos por categoria"]
      ]
    },
    sobre: [
      "O Flowe reúne sua vida financeira em um app: quanto você tem, quanto entrou, quanto saiu e o que falta para chegar nas suas metas.",
      "Dá para usar de graça, com limites de carteiras, cartões e metas. O plano PRO é opcional e tira esses limites."
    ],
    recursos: [
      ["Carteiras e extrato", "Saldo de cada conta e lançamentos por mês, com categorias e filtros."],
      ["Cartões", "Limite usado, faturas abertas e aviso de fatura vencida."],
      ["Investimentos", "Patrimônio e evolução da carteira, com cotações da B3 e de cripto."],
      ["Metas", "Ligue a meta a uma conta ou corretora e acompanhe o progresso."],
      ["Relatórios", "Para onde foi o dinheiro, comparado com a sua média."]
    ],
    info: [["Compras no app", "Plano PRO"]],
    links: [
      ["Site do Flowe", "https://flowegestaofinanceira.com.br"],
      ["Política de privacidade", "https://flowegestaofinanceira.com.br/privacidade"]
    ]
  },
  {
    nome: "Kraki",
    descricao: "Uma dock para Windows com pesquisa, apps fixados, suas IAs e um kraken de estimação.",
    plataforma: "Windows",
    versao: "0.5.5",
    data: "2026-12-26",
    preco: 0,
    icone: "assets/img/kraki.svg",
    imagem: "assets/img/tela-kraki.png",
    alt: "O mascote Kraki acima de um trecho da dock",
    acoes: [
      { rotulo: "Baixar", url: "https://github.com/Luis-unk/kraki-releases/releases/download/v0.5.5/Kraki_0.5.5_x64-setup.exe", baixar: true }
    ],
    instalar: [
      "Baixe e abra o instalador (3,8 MB).",
      "Se o Windows mostrar um aviso de editor desconhecido, é porque o instalador ainda não tem assinatura digital. Em Mais informações, escolha Executar assim mesmo.",
      "Abra o Kraki. Alt+Espaço chama a pesquisa."
    ],
    telas: {
      tamanho: [1440, 960],
      itens: [
        ["assets/img/telas/kraki-dock.png", "A dock com apps, medidores, o Kraki e o painel do Claude aberto"],
        ["assets/img/telas/kraki-pesquisa.png", "Pesquisa com janelas abertas e conversas"],
        ["assets/img/telas/kraki-personalizar.png", "Ajustes de tema, cor e tamanho da dock"]
      ]
    },
    sobre: [
      "O Kraki é uma dock para Windows com seus apps, uma pesquisa rápida e os ajustes que você mais usa. Pode conviver com a barra de tarefas ou ficar no lugar dela.",
      "Quem dá nome ao app é um kraken filhote que mora na dock. Ele dorme, trabalha, comemora e acena conforme o que acontece no computador."
    ],
    recursos: [
      ["Pesquisa com Alt+Espaço", "Encontra apps, janelas abertas e comandos, faz contas e busca na web."],
      ["Apps e janelas", "Fixe seus apps e passe o mouse para ver uma prévia de cada janela."],
      ["Ajustes rápidos", "Wi-Fi, Bluetooth, volume, brilho e luz noturna sem abrir as Configurações."],
      ["Suas IAs, se quiser", "Acompanhe e responda o Claude Code pela dock, ou mande perguntas ao ChatGPT, Gemini e outras."],
      ["Metas e faturamento", "Checklists, contadores e vendas da Stripe ou RevenueCat na barra."],
      ["Do seu jeito", "Temas, cores, posição na tela, animações e acessórios para o Kraki."]
    ],
    novidades: [
      "Wi-Fi: veja as redes por perto e conecte com senha, direto na dock",
      "Bluetooth: veja os dispositivos pareados e adicione novos",
      "Rede e hotspot: conexões ativas, aparelhos conectados, nome e senha",
      "Sombra da dock e dos painéis sem corte na borda da janela"
    ],
    info: [["Tamanho", "3,8 MB"], ["Sistema", "Windows 64 bits"]],
    links: [
      ["Todas as versões", "https://github.com/Luis-unk/kraki-releases/releases"]
    ]
  }
];
