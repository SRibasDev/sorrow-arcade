export const images = {
  "flesh-tech-logo": "Flesh Tech",
  "oliver-concept-digital-crop.svg": "Desenho digital de Oliver",
  "oliver-concept-sketch-crop.svg": "Esboço de Oliver no caderno",
  "chimera-one": "Quimera — primeira versão em pixel art",
  "quimera-combate.gif": "Quimera — animação de combate",
  "chimera-two": "Quimera — segunda versão em pixel art",
  "IMG-20261129-WA0056.jpg": "Esboço de personagem feminina",
  "IMG-20261129-WA0055.jpg": "Esboço de uma família",
  "IMG-20261129-WA0054.jpg": "Esboço de personagem masculino",
  lorena: "Imagem anexada de Lorena",
  "discarded-character": "Desenho à mão de um personagem descartado",
  "camera-one": "Desenho de uma criatura feito em um caderno",
  "camera-two": "Pixel art menor do personagem Câmera",
  "camera-three": "Pixel art maior do personagem Câmera",
  "camera-animacao.gif": "Câmera — animação em pixel art",
  "camera-four":
    "Pixel art de uma criatura vermelha com armadura e membros alongados",
  "rat-one": "Desenho a lápis de um rato monstruoso de frente",
  "rat-two": "Desenho a lápis de um rato monstruoso de perfil",
  "rat-three": "Pixel art de um rato monstruoso",
  "amulets-one": "Pixel art de um besouro cinzento",
  "amulets-two": "Pixel art de um amuleto verde",
  "amulets-three": "Pixel art de um colar prateado com manchas de sangue",
  "reference-music-one": "Piano antigo de madeira com banco",
  "reference-music-two":
    "Sala histórica com alto-falantes e instrumentos acústicos",
  "story-one": "Pessoa recém-acordada em um quarto silencioso",
  "story-two": "Quarto vazio iluminado por luz fria",
  "story-three": "Corredor de hospital vazio",
  "story-four": "Porta aberta para um corredor escuro",
  "art-one": "Pixel art de um personagem dividido entre vermelho e amarelo",
  "art-two": "Pixel art de um personagem com metade do corpo vermelha",
  "art-three": "Desenho colorido de uma criatura humanoide",
  "art-four": "Esboço a lápis de uma criatura alongada",
  "art-five": "Desenho a lápis de uma criatura com grandes orelhas",
};

export const texts = {
  history:
    "Oliver é um homem infectado por um vírus radioativo que causou uma pandemia global. Capturado por médicos para estudo, ele foi separado da irmã, Graziela, e ficou seis meses confinado em um hospital. Depois que os médicos morrem misteriosamente em um ataque, ele escapa e sai em busca da irmã, uma das poucas coisas que ainda o fazem lembrar que foi humano, enfrentando pelo caminho outros infectados que perderam a consciência e as memórias. A narrativa é contada por documentos encontrados durante a exploração, como em Sweet Home, e os conflitos entre personagens se inspiram em Arcane. A ideia nasceu de um projeto antigo e descartado, o Magotron.",
  gameplay:
    "O jogador explora o hospital, onde os recursos são escassos, lê documentos que revelam a história e enfrenta infectados em combate por turnos, inspirado em Fear & Hunger pela dificuldade alta e pela necessidade de planejar cada ação. Vida e sanidade precisam ser administradas com atenção, assim como o uso de itens como medicamentos. Fugir de um confronto também é uma opção estratégica, já que nem todo inimigo vale o risco. No jogo completo, o diferencial seria a fusão de carne e tecnologia, com criaturas híbridas.",
  oliver:
    "A capa foi inspirada no pôster de A Morte do Demônio (2013) e na arte de Doom, com paleta de vermelhos estudada a partir de imagens de veias e vísceras. Oliver mistura a ideia de criatura de Frankenstein, inspirada em Kyle Spencer (American Horror Story), com o braço enorme de William Birkin (Resident Evil 2). Na pixel art, o sprite dele passou para uma resolução maior para ganhar detalhes. Os monstros seguem a identidade visual de Look Outside, e entre os inimigos estão o Rato e o Câmera, este inspirado na Singularidade de Dead by Daylight. Um inimigo que liberava veneno ao perder uma parte do corpo foi desenhado, mas não implementado.",
  programming:
    "A equipe não tinha domínio prévio da Godot, então o método foi pesquisar tutoriais no YouTube, testar o código em um projeto separado e depois adaptá-lo e reescrevê-lo para o jogo. O inventário tem itens arrastáveis divididos em setores por tipo, e a equipe corrigiu um bug de duplicação de itens ao equipar e desequipar. O menu principal serviu de base para o de pausa, que depois foi movido para uma cena independente. O combate tem tela própria, e nas cutscenes foi preciso ajustar o posicionamento do personagem.",
  privacy:
    "Esta seção reúne informações de comunicação e divulgação do projeto. O menu não coleta dados pessoais, não solicita credenciais e não envia informações para terceiros.",
};

export const scenes = [
  {
    description:
      "Você abre os olhos lentamente. O quarto está silencioso. Depois de tanto tempo confinado, talvez seja hora de levantar da cama.",
    action: "LEVANTAR DA CAMA",
    image: "story-one",
  },
  {
    description:
      "Você se põe de pé e observa o quarto: a cama, os aparelhos e a luz fria que pisca no teto. Tudo parece parado no tempo.",
    action: "OBSERVAR O QUARTO",
    image: "story-two",
  },
  {
    description:
      "Não há médicos, vozes ou passos no corredor. O hospital está vazio, e o silêncio confirma que algo aconteceu enquanto você dormia.",
    action: "IR ATÉ A PORTA",
    image: "story-three",
  },
  {
    description:
      "A porta se abre antes que você toque na maçaneta. Do outro lado, o corredor está deserto. A saída está logo adiante.",
    action: "SAIR DO QUARTO",
    image: "story-four",
  },
];
