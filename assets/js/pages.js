import { texts } from "./content.js";

const choice = (label, page) => ({ label, page });
const reference = (label, url) => ({ label, url });

export const pages = {
  trailer: {
    title: "Trailer",
    eyebrow: "INTERVALO // MATERIAL RESERVADO",
    parent: "menu",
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
    copy: "O Câmera se inspira na Singularidade e combina vigilância, tecnologia e horror.",
    links: [
      reference("A Singularidade", "https://deadbydaylight.com/game/characters/the-singularity/"),
      reference("KMFDM", "https://www.kmfdm.net/"),
    ],
    actions: [choice("DOSSIÊ DE LORENA", "lorena")],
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
        "title": "Música concreta",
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
        "title": "Instrumentos experimentais",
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
  history: { title: "História", parent: "topics", copy: texts.history },
  art: {
    title: "Desenho e criação",
    parent: "topics",
    choices: [
      choice("OLIVER", "oliver"),
      choice("CÂMERA", "camera"),
      choice("RATO", "rat"),
      choice("CHIMERA", "chimera"),
      choice("PERSONAGEM DESCARTADO", "discarded"),
    ],
  },
  oliver: {
    title: "Oliver",
    parent: "art",
    copy: texts.oliver,
    collection: ["art-one", "art-two", "art-three", "art-four", "art-five"],
  },
  camera: {
    title: "Câmera",
    parent: "art",
    gallery: ["camera-one", "camera-two", "camera-three", "camera-four"],
  },
  rat: {
    title: "Rato",
    parent: "art",
    gallery: ["rat-one", "rat-two", "rat-three"],
  },
  chimera: {
    title: "Chimera",
    parent: "art",
    copy: "A Chimera representa a fusão de carne e tecnologia que define os monstros híbridos do projeto.",
  },
  discarded: {
    title: "Personagem descartado",
    parent: "art",
    gallery: ["discarded-character"],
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
  privacy: { title: "LGPD/Marketing", parent: "topics", copy: texts.privacy },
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
