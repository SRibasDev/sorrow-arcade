import { texts } from "./content.js";

const choice = (label, page) => ({ label, page });

export const pages = {
  "studio-intro": {
    title: "Flesh Tech",
    parent: "menu",
    logo: "flesh-tech-logo",
    actions: [choice("CONTINUAR →", "trailer")],
  },
  trailer: {
    title: "Trailer",
    eyebrow: "INTERVALO // MATERIAL RESERVADO",
    parent: "studio-intro",
    trailer: "Espaço reservado para o trailer.",
    actions: [choice("PULAR TRAILER", "topics")],
  },
  topics: {
    title: "Escolha um tópico.",
    eyebrow: "ARQUIVO // TÓPICOS",
    parent: "trailer",
    choices: [
      choice("REFERÊNCIAS", "references"),
      choice("HISTÓRIA", "history"),
      choice("DESENHO/CRIAÇÃO", "art"),
      choice("MÚSICA", "music"),
      choice("JOGABILIDADE", "gameplay-menu"),
      choice("LGPD/MARKETING", "privacy"),
      choice("CONSIDERAÇÕES FINAIS", "conclusion"),
    ],
  },
  references: {
    title: "Referências",
    parent: "topics",
    referencePack: 1,
    nextReferences: "more-references",
    references: [
      {
        "title": "Resident Evil",
        "image": "IMG-20261128-WA0176.jpg",
        "tag": "Survival horror",
        "url": "https://www.residentevil.com/"
      },
      {
        "title": "Fear & Hunger",
        "image": "IMG-20261128-WA0175.jpg",
        "tag": "Combate e dificuldade",
        "url": "https://mirohaver.itch.io/fear-hunger"
      },
      {
        "title": "Look Outside",
        "image": "IMG-20261128-WA0180.jpg",
        "tag": "Identidade visual e criaturas",
        "url": "https://store.steampowered.com/app/3373660/Look_Outside/"
      },
      {
        "title": "The Binding of Isaac",
        "image": "IMG-20261128-WA0179.jpg",
        "tag": "Referência visual",
        "url": "https://store.steampowered.com/app/250900/The_Binding_of_Isaac_Rebirth/"
      },
      {
        "title": "Arcane",
        "image": "IMG-20261128-WA0178.jpg",
        "tag": "Narrativa e personagens",
        "url": "https://www.netflix.com/title/81435684"
      },
      {
        "title": "Sweet Home (1989)",
        "image": "IMG-20261128-WA0177.jpg",
        "tag": "Exploração e documentos",
        "url": "https://en.wikipedia.org/wiki/Sweet_Home_(video_game)"
      }
    ],
  },
  "more-references": {
    title: "Mais referências",
    parent: "references",
    referencePack: 2,
    nextReferences: "sound-references",
    references: [
      {
        "title": "Look Outside",
        "image": "IMG-20261128-WA0173.jpg",
        "tag": "Combate e horror",
        "url": "https://store.steampowered.com/app/3373660/Look_Outside/"
      },
      {
        "title": "A Singularidade",
        "image": "IMG-20261128-WA0174.jpg",
        "tag": "Carne e tecnologia",
        "portrait": true,
        "url": "https://deadbydaylight.com/game/characters/the-singularity/"
      },
      {
        "title": "Resident Evil 2",
        "image": "IMG-20261128-WA0181.jpg",
        "tag": "Mutações e horror corporal",
        "url": "https://www.residentevil.com/"
      }
    ],
    backLabel: "← REFERÊNCIAS ANTERIORES",
  },
  "sound-references": {
    title: "Referências musicais",
    parent: "more-references",
    referencePack: 3,
    references: [
      {
        "title": "L'Aviatore Dro",
        "image": "IMG-20261128-WA0182.jpg",
        "tag": "Experimentação sonora",
        "portrait": true
      },
      {
        "title": "KMFDM",
        "image": "IMG-20261128-WA0183.jpg",
        "tag": "Música industrial",
        "portrait": true,
        "url": "https://www.kmfdm.net/"
      },
      {
        "title": "Risveglio di una Città",
        "image": "IMG-20261128-WA0184.jpg",
        "tag": "Texturas e sonoridades"
      }
    ],
    backLabel: "← REFERÊNCIAS ANTERIORES",
  },
  lorena: {
    title: "Lorena",
    eyebrow: "DOSSIÊ // NÃO CONFIE NA TELA",
    parent: "references",
    copy: "Compositora e documentarista, Lorena trabalha com documentos, registros e pesquisa documental. Chamada de “Jovem Menina” pelos amigos, ela é desconfiada e obstinada e nunca abandona alguém para trás. Faz slides no tempo livre e organiza pistas em imagens que revelam rastros.",
    gallery: ["lorena"],
  },
  music: {
    title: "Música",
    parent: "topics",
    picture: "reference-music-one",
  },
  history: {
    title: "História",
    parent: "topics",
    gallery: ["IMG-20261129-WA0056.jpg", "IMG-20261129-WA0055.jpg", "IMG-20261129-WA0054.jpg"],
  },
  art: {
    title: "Desenho e criação",
    parent: "topics",
    choices: [
      choice("OLIVER", "oliver"),
      choice("CÂMERA", "camera"),
      choice("RATO", "rat"),
      choice("QUIMERA", "chimera"),
    ],
  },
  oliver: {
    title: "Oliver",
    parent: "art",
    mediaCollection: [
      { image: "oliver-concept-digital-crop.svg" },
      { image: "oliver-concept-sketch-crop.svg" },
      { image: "art-one" },
      { image: "art-two" },
      { video: "1000469724.mp4" },
      { video: "1000469725.mp4" },
      { video: "1000469453.mp4" },
    ],
  },
  camera: {
    title: "Câmera",
    parent: "art",
    gallery: ["camera-one", "camera-two", "camera-three", "camera-animacao.gif"],
  },
  rat: {
    title: "Rato",
    parent: "art",
    gallery: ["rat-one", "rat-two", "rat-three"],
  },
  chimera: {
    title: "Quimera",
    parent: "art",
    gallery: ["chimera-one", "chimera-two", "quimera-combate.gif"],
  },
  "gameplay-menu": {
    title: "Jogabilidade",
    parent: "topics",
    choices: [choice("COMBATE", "combat"), choice("EXPLORAÇÃO", "exploration")],
  },
  combat: {
    title: "Combate",
    parent: "gameplay-menu",
    video: "combate.mp4",
  },
  exploration: {
    title: "Exploração",
    parent: "gameplay-menu",
    video: "exploracao.mp4",
  },
  privacy: {
    title: "LGPD/Marketing",
    parent: "topics",
    copy: "O jogo é 16+, para PC, com compra única e sem microtransações, vendido na Steam e no itch.io. O público é a persona João, de 20 a 35 anos, mais os jogadores de 16 e 17 anos. A divulgação usa demo gratuita, Discord, devlog, trailer e criadores brasileiros de terror e RPG. Como pode haver coleta de dados (e-mail, uso, relatórios de erro), é preciso ter política de privacidade e coletar só o necessário. Adolescentes têm proteção especial pela LGPD e pelo ECA Digital, e por isso a classificação 16+ deve aparecer na loja e nas peças. Nada deve ser direcionado a menores de 16 anos, e toda divulgação paga de criadores deve ser identificada como publicidade (CONAR).",
  },
  conclusion: {
    title: "Considerações finais",
    parent: "topics",
    copy: "Sorrow entrega uma demo funcional de uma fase, com história, exploração, combate por turnos e gerenciamento de vida e sanidade. A equipe aprendeu a Godot do zero e planejou o jogo como produto, com marketing e análise legal. Faltam testes com jogadores, mais fases, licenças regularizadas e registro da marca.",
    actions: [choice("FINALIZAR JORNADA", "thanks")],
  },
  thanks: {
    title: "Obrigado!",
    eyebrow: "FIM DA JORNADA",
    parent: "conclusion",
    copy: "Agradecemos a sua atenção e por nos acompanhar nesta jornada. Esperamos que tenha gostado de conhecer o nosso projeto!",
    actions: [choice("VOLTAR AO MENU INICIAL", "menu")],
    backLabel: "← CONSIDERAÇÕES FINAIS",
  },
  story: { title: "História", parent: "menu" },
  options: {
    title: "Opções",
    eyebrow: "CONFIGURAÇÃO DA MÁQUINA",
    parent: "menu",
  },
  exit: {
    title: "Até logo.",
    eyebrow: "FIM DA TRANSMISSÃO",
    copy: "A tela se apaga. Mas alguém ainda está jogando.",
    parent: "menu",
    backLabel: "VOLTAR AO MENU →",
  },
};
