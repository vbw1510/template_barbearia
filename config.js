/* ==========================================================
   CONFIG DO CLIENTE — é só isso que você edita.
   Fotos: link da internet OU arquivo local ("fotos/corte1.jpg").
   As fotos de exemplo são do Unsplash (gratuitas). Troque
   pelas fotos reais do cliente quando ele fechar.
   ========================================================== */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

window.SITE = {
  preview: true,                 // true = faixa de prévia + não aparece no Google. Troque para false ao publicar.
  mostrarModelos: true,          // mostra no rodapé os botões "Modelo 1 / Modelo 2" para o cliente escolher. false = esconde.

  nome: "Navalha",               // aparece grande no logo e no rodapé
  nomeCompleto: "Barbearia Navalha",
  slogan: "Barbearia em Mongaguá",
  descricao: "Corte, barba e cuidado masculino com hora marcada, no coração de Mongaguá.",
  logo: "",                      // ex.: "fotos/logo.png" (deixe vazio para usar só o nome)
  corDestaque: "",               // opcional. Ex.: "#e63946" (vermelho), "#3ddc84" (verde). Vazio = dourado.

  whatsapp: "5513999999999",     // só números: 55 + DDD + número
  telefoneExibicao: "(13) 99999-9999",
  instagram: "barbearianavalha", // sem @
  endereco: "Av. São Paulo, 1000 - Centro",
  cidade: "Mongaguá - SP",
  mapsQuery: "",                 // opcional: texto para o mapa achar o lugar certinho

  hero: {
    linha1: "Corte",
    linha2: "com",               // aparece vazada (só contorno)
    linha3: "atitude",           // aparece na cor de destaque
    texto: "Degradê na régua, barba na toalha quente e aquele atendimento que faz você voltar. Agende em 30 segundos.",
    foto: U("1599351431202-1e0f0137899a", 1920),
    fotoModelo2: U("1503951914875-452162b0f3f1", 1920)   // foto do topo no Modelo 2 (opcional)
  },
  notaGoogle: "4,9",
  avaliacoesGoogle: "312 avaliações no Google",

  letreiro: ["Corte", "Barba", "Degradê", "Pigmentação", "Sobrancelha", "Dia do noivo"],

  sobre: {
    titulo: "Mais que um corte, um ritual",
    texto: [
      "A Navalha nasceu para ser o lugar onde o homem de Mongaguá cuida do visual sem pressa e sem frescura.",
      "Profissionais experientes, ambiente climatizado, uma cerveja gelada e a playlist certa. Você só precisa sentar."
    ],
    desde: "2018",
    fotos: [U("1585747860715-2ba37e788b70", 900), U("1621605815971-fbc98d665033", 700)],
    diferenciais: ["Hora marcada", "Ar-condicionado", "Toalha quente", "Cerveja gelada", "Pix e cartão"]
  },
  numeros: [
    { valor: "3K+", rotulo: "clientes atendidos" },
    { valor: "4,9", rotulo: "nota no Google" },
    { valor: "7", rotulo: "anos de navalha" }
  ],

  // "foto" de cada categoria aparece flutuando quando passa o mouse no serviço
  servicos: [
    {
      categoria: "Cabelo", foto: U("1647140655214-e4a2d914971f", 600),
      itens: [
        { nome: "Corte masculino", preco: "R$ 40", duracao: "40 min" },
        { nome: "Degradê / fade", preco: "R$ 45", duracao: "45 min" },
        { nome: "Corte infantil", preco: "R$ 35", duracao: "30 min", descricao: "Até 12 anos" },
        { nome: "Pigmentação", preco: "R$ 30", duracao: "20 min" }
      ]
    },
    {
      categoria: "Barba", foto: U("1599011176306-4a96f1516d4d", 600),
      itens: [
        { nome: "Barba completa", preco: "R$ 35", duracao: "30 min", descricao: "Com toalha quente" },
        { nome: "Barboterapia", preco: "R$ 50", duracao: "45 min" },
        { nome: "Pezinho e acabamento", preco: "R$ 15", duracao: "10 min" }
      ]
    },
    {
      categoria: "Combos", foto: U("1605497788044-5a32c7078486", 600),
      itens: [
        { nome: "Corte + barba", preco: "R$ 70", duracao: "1h10" },
        { nome: "Corte + barba + sobrancelha", preco: "R$ 80", duracao: "1h20" },
        { nome: "Dia do noivo", preco: "R$ 180", duracao: "2h", descricao: "Corte, barba, limpeza de pele e drink" }
      ]
    }
  ],

  // Banner de propaganda. Para esconder: promo: null
  promo: {
    rotulo: "Combo do mês",
    titulo: "Corte + barba",
    texto: "Chegou o verão: renove o visual completo com desconto. Válido de terça a quinta até 31/12.",
    de: "R$ 70",
    por: "R$ 55",
    foto: U("1503951914875-452162b0f3f1", 1600),
    servico: "Corte + barba"     // já deixa esse serviço escolhido no agendamento
  },

  lookbook: [
    { titulo: "Low fade", detalhe: "Degradê baixo", foto: U("1635273051937-a0ddef9573b6", 700) },
    { titulo: "Social", detalhe: "Clássico na tesoura", foto: U("1593702275687-f8b402bf1fb5", 700) },
    { titulo: "Barba lenhador", detalhe: "Desenho + navalha", foto: U("1630827020718-3433092696e7", 700) },
    { titulo: "Mid fade", detalhe: "Degradê médio", foto: U("1567894340315-735d7c361db0", 700) },
    { titulo: "Texturizado", detalhe: "Tesoura e pomada", foto: U("1657105052497-f996284ffff8", 700) },
    { titulo: "Acabamento", detalhe: "Navalha", foto: U("1621645582931-d1d3e6564943", 700) }
  ],

  equipe: [
    { nome: "Rafael", funcao: "Especialista em fade", foto: U("1599834562135-b6fc90e642ca", 600) },
    { nome: "Diego", funcao: "Barba e navalha", foto: U("1618049049816-43a00d5b0c3d", 600) },
    { nome: "Lucas", funcao: "Cortes clássicos", foto: U("1562004760-aceed7bb0fe3", 600) }
  ],

  depoimentos: [
    { nome: "Marcos A.", texto: "Melhor degradê da Baixada. Marco toda quinzena e nunca atrasa.", quando: "há 2 semanas" },
    { nome: "Felipe R.", texto: "Atendimento top, ambiente massa. A barba com toalha quente é outro nível.", quando: "há 1 mês" },
    { nome: "João P.", texto: "Levei meu filho e ele saiu se achando. Virou a barbearia da família.", quando: "há 3 meses" }
  ],

  // Horário de funcionamento: ["abre", "fecha"] ou null para fechado.
  // O agendamento usa isso para mostrar só dias e horários possíveis.
  funcionamento: {
    dom: ["08:00", "12:00"],
    seg: null,
    ter: ["09:00", "20:00"],
    qua: ["09:00", "20:00"],
    qui: ["09:00", "20:00"],
    sex: ["09:00", "20:00"],
    sab: ["08:00", "18:00"]
  },
  intervaloMinutos: 30
};
