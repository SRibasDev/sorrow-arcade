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
      choice("PROGRAMAÇÃO", "programming"),
      choice("LGPD/MARKETING", "privacy"),
    ],
  },
  references: {
    title: "Referências",
    parent: "topics",
    choices: [
      choice("REFERÊNCIAS DA HISTÓRIA", "history-references"),
      choice("REFERÊNCIAS DOS PERSONAGENS", "character-references"),
      choice("REFERÊNCIAS MUSICAIS", "music-references"),
    ],
  },
  "history-references": {
    title: "Referências da história",
    parent: "references",
    links: [
      reference("Fear & Hunger", "https://mirohaver.itch.io/fear-hunger"),
      reference("Arcane", "https://www.netflix.com/title/81435684"),
      reference("Resident Evil", "https://www.residentevil.com/"),
      reference(
        "Sweet Home (1989)",
        "https://en.wikipedia.org/wiki/Sweet_Home_(video_game)",
      ),
      reference(
        "Look Outside",
        "https://store.steampowered.com/app/3373660/Look_Outside/",
      ),
    ],
  },
  "character-references": {
    title: "Referências dos personagens",
    parent: "references",
    copy: "O Câmera se inspira na Singularidade e combina vigilância, tecnologia e horror.",
    choices: [choice("DOSSIÊ DE LORENA", "lorena")],
    links: [
      reference(
        "A Singularidade",
        "https://deadbydaylight.com/game/characters/the-singularity/",
      ),
    ],
  },
  lorena: {
    title: "Lorena",
    eyebrow: "DOSSIÊ // NÃO CONFIE NA TELA",
    parent: "character-references",
    copy: "Compositora e documentarista, Lorena trabalha com documentos, registros e pesquisa documental. Chamada de “Jovem Menina” pelos amigos, ela é desconfiada e obstinada e nunca abandona alguém para trás. Faz slides no tempo livre e organiza pistas em imagens que revelam rastros.",
    gallery: ["lorena"],
  },
  "music-references": {
    title: "Referências musicais",
    parent: "references",
    gallery: ["reference-music-one", "reference-music-two"],
    links: [reference("KMFDM", "https://www.kmfdm.net/")],
  },
  music: {
    title: "Música",
    parent: "topics",
    gallery: ["reference-music-one", "reference-music-two"],
    links: [reference("KMFDM", "https://www.kmfdm.net/")],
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
    choices: [choice("AMULETOS", "amulets"), choice("GAMEPLAY", "gameplay")],
  },
  amulets: {
    title: "Amuletos",
    parent: "gameplay-menu",
    gallery: ["amulets-one", "amulets-two", "amulets-three"],
  },
  gameplay: {
    title: "Gameplay",
    parent: "gameplay-menu",
    copy: texts.gameplay,
  },
  programming: {
    title: "Programação",
    parent: "topics",
    copy: texts.programming,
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
