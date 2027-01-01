"use strict";

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

function closeMenu() {
  if (!menuButton || !siteNav) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
  siteNav.classList.remove("is-open");
}

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 620) closeMenu();
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const books = [
  { title: "O Alquimista", author: "Paulo Coelho", category: "Literatura Brasileira", href: "https://link.amazon/B0fd1gKy0", cover: "https://m.media-amazon.com/images/P/8584395768.01._SCLZZZZZZZ_SX500_.jpg", reel: "https://www.instagram.com/reel/DgK3EW6R1Qc/", caption: "Um pastor andaluz sonha, duas noites seguidas, com um tesouro escondido junto às pirâmides do Egito — e decide atravessar o mundo para encontrá-lo.\n\nEm O Alquimista, Paulo Coelho acompanha Santiago da Andaluzia ao deserto, entre mercadores, cristais e sinais, numa jornada em que cada encontro transforma o viajante. É uma fábula sobre escutar o próprio coração e perseguir aquilo que o livro chama de Lenda Pessoal.\n\nE você, está seguindo o seu sonho?" },
  { title: "O jogador", author: "Fiódor Dostoiévski", category: "Literatura Clássica", href: "https://link.amazon/B0hO2WnFI", publisher: "Principis", pages: "160 páginas", isbn: "9786550973551", cover: "https://m.media-amazon.com/images/I/71K9SUr-adL._SL1500_.jpg", copy: "Uma aposta nunca fica só na mesa. Em O jogador, Dostoiévski transforma o fascínio pelo acaso e a compulsão em um retrato psicológico intenso.", reel: "https://www.instagram.com/reel/DgKX5oVvidC/", caption: "Uma aposta nunca fica só na mesa.\n\nEm O jogador, Dostoiévski coloca Aleksei Ivánovitch, um jovem preceptor, diante da roleta de Roulettenburg — e mostra como o fascínio pelo acaso vira compulsão, humilhação e uma forma torta de esperança. Escrito em apenas 26 dias, sob a pressão das próprias dívidas de jogo, é um retrato psicológico intenso de quem aposta a vida numa única rodada.\n\nEntre moeda, mesa e risco, o que o jogo promete — e o que cobra?" },
  { title: "Crime e Castigo — edição luxo, capa dura", author: "Fiódor Dostoiévski", category: "Literatura Clássica", href: "https://link.amazon/B03tskvTX", cover: "https://m.media-amazon.com/images/I/71T0vj22qyL._SL1200_.jpg", reel: "https://www.instagram.com/reel/Df4pafnopJb/", caption: "Uma ideia pode justificar um crime?\n\nRaskólnikov, um ex-estudante pobre de São Petersburgo, tenta acreditar que sim: se alguns homens estão acima da moral comum, matar uma velha usurária seria apenas um cálculo. Mas a culpa e a investigação começam a abalar, uma a uma, as certezas que ele construiu.\n\nEm Crime e Castigo, Dostoiévski conduz o leitor por uma mente em conflito e por uma cidade marcada pela pobreza, pela indiferença e pela busca de sentido.\n\nAté onde uma ideia consegue nos levar — antes de nos cobrar o preço?" },
  { title: "Grande sertão: veredas (Edição especial 70 anos)", author: "João Guimarães Rosa", category: "Literatura", href: "https://link.amazon/B0fHRi0MH", cover: "https://m.media-amazon.com/images/I/91mSqSRWh9L._SL1500_.jpg", reel: "https://www.instagram.com/reel/DgFUoUhIGsN/", caption: "Viver é muito perigoso.\n\nÉ Riobaldo, jagunço já velho, quem conta: a vida no sertão, as guerras entre bandos, o amor impossível por Diadorim e a dúvida que atravessa tudo — houve ou não houve um pacto com o diabo?\n\nEm Grande sertão: veredas, João Guimarães Rosa reinventa a língua para narrar um sertão onde amor, coragem e dilemas morais ganham dimensão épica. Um dos maiores romances da literatura brasileira.\n\nO que o sertão de Riobaldo ainda pergunta para quem lê hoje?" },
  { title: "Tabacaria", author: "Fernando Pessoa e Álvaro de Campos", category: "Literatura", href: "https://link.amazon/B0eqswz6j", cover: "https://m.media-amazon.com/images/I/61t6ZwnZnBL._SL1000_.jpg", reel: "https://www.instagram.com/reel/Df9fwpghaMc/", caption: "Não sou nada. Nunca serei nada. Não posso querer ser nada.\n\nÉ assim que Álvaro de Campos, heterónimo de Fernando Pessoa, começa Tabacaria — diante da janela, olhando a tabacaria em frente, enquanto o mundo lá fora segue indiferente à vida por dentro.\n\nEntre negação, sonhos e cenas cotidianas, o poema transforma tédio e inquietação numa experiência poética intensa: a de quem sonhou todas as vidas e não viveu nenhuma.\n\nQuantas vidas cabem numa janela?" },
  { title: "O conde de Monte Cristo: edição bolso de luxo (Clássicos Zahar)", author: "Alexandre Dumas", category: "Literatura Clássica", href: "https://link.amazon/B073PLJr9", cover: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81ZswN9PVPL._SL1500_.jpg", reel: "https://www.instagram.com/reel/DhG4v4Ks9DM/", caption: "Edmond Dantès tinha tudo: o amor de Mercédès, o comando de um navio, um futuro inteiro pela frente. Até que aqueles em quem ele mais confiava o entregaram — e ele passou 14 anos preso no Castelo de If. Quando saiu de lá, não era mais o mesmo homem. Era o Conde de Monte Cristo.\n\nEsse trecho te pegou? Me conta nos comentários 👇\n\nMusic: Yearning by Shane Ivers - https://www.silvermansound.com" },
  { title: "Eu, Robô", author: "Isaac Asimov", category: "Ficção Científica", href: "https://link.amazon/B0hLa6GVB", cover: "https://m.media-amazon.com/images/I/61ooZHl+CTL._SY522_.jpg", caption: "E se um robô pudesse desobedecer a uma ordem para proteger você?\n\nEm Eu, Robô, Isaac Asimov reúne nove contos ligados pelas Três Leis da Robótica — regras criadas para tornar as máquinas seguras, mas que geram dilemas cada vez mais humanos. É ficção científica sobre lógica, ética e o que acontece quando a máquina entende a regra melhor do que quem a escreveu.\n\nVocê confiaria numa máquina programada para nunca te fazer mal?" },
  { title: "Os Irmãos Karamazov", author: "Fiódor Dostoiévski", category: "Literatura Clássica", href: "https://link.amazon/B08Z0e625", cover: "https://m.media-amazon.com/images/I/81yLmLYadkL._SY522_.jpg", caption: "Três irmãos, um pai odiado por todos — e um assassinato que coloca cada um deles sob suspeita.\n\nEm Os Irmãos Karamazov, Dostoiévski coloca fé, razão e desejo em conflito dentro da mesma família: Dmitri, o impulsivo; Ivan, o intelectual que duvida de Deus; e Aliócha, o noviço que tenta manter todos unidos. Um romance sobre culpa, liberdade e o peso de responder pelos próprios atos.\n\nQuem é mais culpado: quem comete o crime ou quem desejou que ele acontecesse?" },
  { title: "Duna", author: "Frank Herbert", category: "Ficção Científica", href: "https://link.amazon/B03WcyuAm", cover: "https://m.media-amazon.com/images/I/81zN7udGRUL._SY522_.jpg", reel: "https://www.instagram.com/reel/DfUYl6So6FW/", caption: "Em Duna, o deserto não é só cenário: é um mundo que exige atenção, leitura e resistência.\n\nNo planeta Arrakis, a especiaria melange vale mais que qualquer império — e é para lá que Paul Atreides é levado, entre a queda da sua Casa, os Fremen do deserto profundo e visões de um futuro que ele não consegue evitar. Frank Herbert constrói política, ecologia e religião numa única paisagem de areia.\n\nSe você pudesse ver o seu futuro, tentaria mudar algo?" },
  { title: "Vidas Secas", author: "Graciliano Ramos", category: "Literatura Brasileira", href: "https://link.amazon/B02lsaAKw", cover: "https://m.media-amazon.com/images/I/61UQJAGf5hL._SY522_.jpg", reel: "https://www.instagram.com/reel/DfPR6jKo-XS/", caption: "📖 Em Vidas Secas, a seca não é o cenário: ela determina o que uma família pode fazer, imaginar e esperar.\n\nGraciliano Ramos transforma silêncio em forma e paisagem em força. Um romance breve, duro e preciso sobre a dignidade que persiste quando quase tudo é negado.\n\n💭 Qual personagem ficou em você?\n\n🔖 Salve esse post para sua próxima leitura.\n\n#livros #literatura #reflexão #frasesinspiradoras #leitura" },
  { title: "A Morte de Ivan Ilitch", author: "Liev Tolstói", category: "Literatura Clássica", href: "https://link.amazon/B0aJaUIKF", cover: "https://m.media-amazon.com/images/I/61zgVBVoqqL._SY522_.jpg", reel: "https://www.instagram.com/reel/DfHrmRnRELM/", caption: "A vida de Ivan Ilitch parecia correta aos olhos de todos. Mas, diante da morte, surge uma pergunta que nenhuma posição social consegue calar: ele viveu como devia?\r\n\r\nEm A Morte de Ivan Ilitch, Liev Tolstói transforma a doença em um confronto com as convenções, o medo e o valor de uma \r\nexistência inteira.\r\n\r\nUm clássico breve, direto e perturbador — daqueles que continuam ecoando depois da última página.\r\n\r\n🔖Salve para ler e conte: o que faz uma vida ser realmente vivida?\n\n\r\n#livros #literatura #reflexão #leitura #frasesinspiradoras" },
  { title: "Dom Quixote de La Mancha", author: "Miguel de Cervantes", category: "Literatura Clássica", href: "https://link.amazon/B08LhTjQN", cover: "https://m.media-amazon.com/images/I/81XC3IE0biL._SY522_.jpg", reel: "https://www.instagram.com/reel/DfE9rBgR-ot/", caption: "📖 DOM QUIXOTE | Miguel de Cervantes 🐎\n\n✨ E se a verdadeira loucura fosse deixar de sonhar?\n\nDom Quixote é muito mais do que uma história sobre um homem que perdeu a razão. É uma reflexão atemporal sobre nossos sonhos, nossas ilusões e a coragem de acreditar em algo, mesmo quando o mundo inteiro discorda.\n\n💭 E você? Prefere enxergar o mundo como ele é ou como poderia ser?\n\n🔖 Salve este post para sua próxima leitura e compartilhe com alguém que ainda acredita em sonhos impossíveis.\n\n#reflexão #literatura #leitura #livros #frasesinspiradoras" },
  { title: "A última carta", author: "Rebecca Yarros", category: "Romance", href: "https://link.amazon/B01VwTfCp", cover: "https://m.media-amazon.com/images/I/81NjNkmjBqL._SY522_.jpg", reel: "https://www.instagram.com/reel/DfARTNjxuBv/", caption: "Uma promessa pode nascer do luto.\n\nElla perdeu o irmão, militar, e ficou sozinha com os filhos pequenos e uma vida para reconstruir. Do outro lado das cartas que trocava com um amigo dele, Beckett fez uma promessa: cuidar de quem ficou. A última carta, de Rebecca Yarros, é uma história sobre luto, cuidado e a coragem de encontrar um futuro possível depois da perda.\n\nVocê acreditaria numa promessa feita por carta?" },
  { title: "A Biblioteca da Meia-Noite", author: "Matt Haig", category: "Literatura", href: "https://link.amazon/B00RsH1OR", cover: "https://m.media-amazon.com/images/I/61efXnGAjeL._AC_SX679_.jpg", reel: "https://www.instagram.com/reel/De2cMMyPhv4/", caption: "Entre a vida e a morte, existe uma biblioteca. E em cada livro dela, uma vida que Nora Seed poderia ter vivido.\n\nEm A Biblioteca da Meia-Noite, Matt Haig nos convida a olhar de novo para as escolhas, os arrependimentos e as possibilidades que continuam abertas — vidas de sucesso, de amor, de glória, todas à espera de serem experimentadas.\n\nEntre todas as vidas que poderíamos viver, o que, nesta, ainda merece ser descoberto?" },
  { title: "Manual de Epicteto", author: "Epicteto", category: "Filosofia", href: "https://link.amazon/B0jaBVrWE", cover: "https://m.media-amazon.com/images/I/41mn5iCCQsL._SY445_SX342_ML2_.jpg", reel: "https://www.instagram.com/p/Dey1GjMEffg/", caption: "Entre o que depende de nós e o que escapa ao nosso controle, existe um espaço decisivo: a maneira como escolhemos viver.\r\n\r\nNo Manual de Epicteto, a filosofia deixa de ser teoria distante e vira exercício cotidiano de lucidez, liberdade interior e serenidade.\r\n\r\nQual dessas ideias você precisa levar para a sua semana? Salve para reler. 📖\r\n\r\nAs cinco citações vêm do Encheirídion; os capítulos estão indicados nas lâminas.\r\n\r\n#livros #livro #literatura #reflexao #frasedodia" },
  { title: "Noites Brancas", author: "Fiódor Dostoiévski", category: "Literatura", href: "https://link.amazon/B0hu7zr4D", cover: "https://m.media-amazon.com/images/I/91WuvposcCL._AC_SL1500_.jpg", reel: "https://www.instagram.com/reel/DerrQK3xXJK/", caption: "Um minuto de felicidade pode iluminar uma vida inteira?\n\nEm Noites Brancas, Dostoiévski conduz um sonhador solitário pelas ruas de São Petersburgo, onde quatro noites de encontros com Nástienka bastam para acender esperanças — e um amor que talvez exista tanto no coração quanto na imaginação.\n\nUma novela breve e luminosa sobre solidão, sonho e a gratidão por um instante que não volta.\n\nQuanto tempo de felicidade basta para uma vida inteira?" },
  { title: "A estranha na cama", author: "Raphael Montes", category: "Literatura Erotica", href: "https://link.amazon/B09ki0yqb", cover: "https://m.media-amazon.com/images/I/71YSm7ehYqL._AC_UF1000,1000_QL80_FMwebp_.jpg", reel: "https://www.instagram.com/reel/DekNjJsoi-a/", caption: "Uma mulher desconhecida acorda na sua cama. Você não lembra de nada da noite anterior — e ela não quer ir embora.\n\nEm A estranha na cama, Raphael Montes constrói um suspense de apartamento fechado, em que cada resposta da estranha abre uma nova dúvida sobre o protagonista. Tensão curta e direta, daquelas que se lêem de uma sentada.\n\nVocê deixaria ela ficar — ou chamaria a polícia?" },
  { title: "A metamorfose", author: "Franz Kafka", category: "Literatura Clássica", href: "https://link.amazon/B0abFnOI1", cover: "https://m.media-amazon.com/images/I/71neJqQwTjL._SL1144_.jpg", reel: "https://www.instagram.com/reel/DejtD4ixyHM/", caption: "Certa manhã, Gregor Samsa acorda transformado num inseto monstruoso. A primeira preocupação dele não é o corpo novo: é o atraso para o trabalho.\n\nEm A metamorfose, Franz Kafka transforma o absurdo em rotina — a porta do quarto, a família que se afasta, o isolamento que cresce dia após dia. Uma novela breve e perturbadora sobre o que acontece quando deixamos de ser úteis para quem amamos.\n\nO que mais te assusta: a transformação ou o isolamento?" },
  { title: "Verity", author: "Colleen Hoover", category: "Policial, Suspense e Mistério", href: "https://link.amazon/B03PprFcv", cover: "https://m.media-amazon.com/images/I/51ABRx3d7GL._SY445_SX342_ML2_.jpg", reel: "https://www.instagram.com/p/Dec9VNJDQZY/", caption: "Lowen é contratada para terminar a série de livros de Verity Crawford, uma autora famosa agora incapaz de escrever. Na casa dos Crawford, entre os manuscritos, ela encontra uma autobiografia que nunca deveria ser lida.\n\nEm Verity, Colleen Hoover constrói um suspense de segredos, obsessão e versões que se contradizem — em que cada página muda o que pensávamos saber sobre aquela família.\n\nAté onde você iria para proteger seus segredos mais obscuros? E o mais importante: você realmente conhece a pessoa que dorme ao seu lado?" },
  { title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", category: "Fantasia", href: "https://link.amazon/B09oz4h6K", cover: "https://m.media-amazon.com/images/I/41RO433P6VL._SX342_SY445_ML2_.jpg", reel: "https://www.instagram.com/p/DeWkP8DFkol/", caption: "Um piloto cai no deserto e encontra um menino que veio de um asteroide do tamanho de uma casa.\n\nEm O Pequeno Príncipe, Antoine de Saint-Exupéry usa uma história aparentemente simples para falar de amizade, perda e do que os adultos esquecem ao crescer. Um livro curto que muda de sentido a cada releitura, em cada idade.\n\nQual foi a última vez que você olhou para o céu sem pressa?" },
  { title: "Meditações", author: "Marco Aurélio", category: "Filosofia", href: "https://a.co/d/04a1Z5AQ", cover: "https://m.media-amazon.com/images/I/41dSunJl10L._SY445_SX342_QL70_ML2_.jpg", reel: "https://www.instagram.com/reel/DeRq9psRi3z/", caption: "O universo é transformação; a vida é opinião.\n\nMarco Aurélio governava o maior império do seu tempo — e, à noite, escrevia notas para si mesmo sobre o tempo, as mudanças e a morte. Em Meditações, essas notas viram um exercício de lucidez: aceitar o que não controlamos e cuidar do que depende de nós.\n\nQuase dois mil anos depois, continuam abrindo perguntas sobre a forma como vivemos.\n\nQual dessas ideias ficou com você?" },
  { title: "Dom Casmurro", author: "Machado de Assis", category: "Literatura Brasileira", href: "https://link.amazon/B0aKjViIF", cover: "https://m.media-amazon.com/images/I/713toqhfH8L._SY385_.jpg", reel: "https://www.instagram.com/p/DeNgiIEDVdh/", caption: "Bentinho jura que Capitu o traiu. O problema é que só temos a palavra dele.\n\nEm Dom Casmurro, Machado de Assis constrói o romance mais debatido da literatura brasileira: ciúme, memória e um narrador que monta o próprio caso como um advogado. Mais de um século depois, a pergunta continua sem resposta definitiva.\n\nPara você: traiu ou não traiu?" },
  { title: "1984", author: "George Orwell", category: "Ficção Científica Distópico", href: "https://link.amazon/B0gCU2gpV", cover: "https://m.media-amazon.com/images/I/61hAKXNgRpL._SY385_.jpg", reel: "https://www.instagram.com/p/DeN3kXbDTWq/", caption: "E se alguém pudesse vigiar não só o que você faz, mas também o que você pensa?\n\nEm 1984, George Orwell imagina um Estado que controla a linguagem, reescreve o passado e transforma a vigilância em rotina. Winston Smith trabalha apagando registros para o Partido — até começar a guardar um diário escondido. Um romance sobre poder, verdade e liberdade interior.\n\nO que você faria se soubesse que está sendo observado o tempo todo?" },
  { title: "A Sociedade do Anel", author: "J. R. R. Tolkien", category: "Fantasia", href: "https://link.amazon/B0b03XCgX", cover: "https://m.media-amazon.com/images/I/81hCVEC0ExL._SY466_.jpg", reel: "https://www.instagram.com/reel/DeT4z18o-4I/", caption: "Um hobbit recebe de herança um anel — e descobre que ele é a arma mais perigosa da Terra-média.\n\nEm A Sociedade do Anel, J. R. R. Tolkien leva Frodo para fora do Condado, acompanhado por Gandalf, Aragorn, Legolas, Gimli e outros hobbits, numa jornada em que pequenos atos de coragem cotidiana podem mudar o rumo da história. Não é preciso poder ou status para fazer a diferença: é preciso dar o primeiro passo.\n\nE você, tem tido coragem de fazer o que precisa ser feito?" },
  { title: "A Arte da Guerra", author: "Sun Tzu", category: "Literatura Clássica", href: "https://link.amazon/B03iYtUzS", publisher: "Editora Garnier", pages: "80 páginas", isbn: "9786584956230", cover: "https://http2.mlstatic.com/D_NQ_NP_764775-MLA117883296963_092026-O.webp", copy: "Um tratado milenar sobre estratégia: vencer sem lutar, conhecer a si mesmo e ao adversário, e transformar inteligência em vitória.", reel: "https://www.instagram.com/reel/DgiDxnIsDjz/", caption: "A suprema arte da guerra é derrotar o inimigo sem lutar.\n\nSun Tzu escreveu há mais de 2.500 anos — e cada frase continua valendo para as batalhas de hoje: as que lutamos com os outros, e as que lutamos com a gente mesmo.\n\nComenta QUERO que eu te mando o link do livro na DM.\n\nSegue @margemaberta — frases que ficam, livros que continuam.\n\nMusic: All The Tea In China by Shane Ivers - https://www.silvermansound.com\n\n#AArteDaGuerra #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "A hora da estrela — Edição comemorativa", author: "Clarice Lispector", category: "Literatura Brasileira", href: "https://link.amazon/B05MSEpUW", publisher: "Rocco", pages: "88 páginas", isbn: "9786555320350", cover: "https://m.media-amazon.com/images/I/51BofHhKUEL._AC_SL1500_.jpg", copy: "Macabéa, 19 anos, datilógrafa alagoana no Rio, quase invisível para o mundo — até que, na hora da morte, ela enfim se vê. Último livro publicado em vida por Clarice Lispector.", reel: "https://www.instagram.com/reel/Dg6X_p3MK1Q/", caption: "Macabéa tinha 19 anos, era datilógrafa no Rio — e quase ninguém a via.\n\nEm A hora da estrela, Clarice Lispector conta a história de uma mulher que o mundo insiste em não notar. E é justamente por isso que ela importa.\n\n\"Não notam sequer que são facilmente substituíveis e que tanto existiriam como não existiriam.\"\n\nSão só 88 páginas. Cabe numa tarde — e fica por muito tempo.\n\nQual desses trechos te pegou? Me conta nos comentários 👇\n\nO link do livro está na bio.\n\nSegue @margemaberta para mais livros assim.\n\nMúsica: \"Dawn's Break\" — Shane Ivers (CC BY 4.0) — https://www.silvermansound.com\n\n#AHoraDaEstrela #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "Cem anos de solidão", author: "Gabriel García Márquez", category: "Literatura Clássica", href: "https://link.amazon/B0hTfFWY1", publisher: "Record", pages: "448 páginas", isbn: "9788501012074", cover: "https://m.media-amazon.com/images/I/515cVYLIP9L._AC_SL1500_.jpg", copy: "Macondo, uma aldeia fundada pela família Buendía, e cem anos de uma estirpe — guerras, amores, profecias, chuvas e esquecimento — em que o fantástico acontece como se fosse cotidiano. Nobel de Literatura 1982.", reel: "https://www.instagram.com/reel/DgqnYZRO-0y/", caption: "Muitos anos depois, diante do pelotão de fuzilamento, o Coronel Aureliano Buendía havia de recordar aquela tarde remota em que seu pai o levou para conhecer o gelo.\n\nÉ assim que começa Cem anos de solidão — com uma das aberturas mais famosas da literatura.\n\nEm Macondo, uma aldeia fundada pela família Buendía, o fantástico acontece como se fosse cotidiano: chove por quatro anos, as coisas têm vida própria, e uma estirpe inteira vive cem anos de solidão.\n\nQual desses trechos te pegou? Me conta nos comentários 👇\n\nO link do livro está na bio.\n\nSegue @margemaberta para mais livros assim.\n\nMúsica: \"Al Andalus\" — Shane Ivers (CC BY 4.0) — https://www.silvermansound.com\n\n#CemAnosDeSolidão #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "Os miseráveis", author: "Victor Hugo (texto adaptado de Júlio Emílio Braz)", category: "Literatura Clássica", href: "https://link.amazon/B04B2ZwDa", publisher: "Principis", pages: "208 páginas", isbn: "9786555520811", cover: "https://m.media-amazon.com/images/I/41tVmaj+ffL._AC_SL1500_.jpg", copy: "Jean Valjean, um ex-presidiário em busca de redenção, o bispo que lhe dá uma segunda chance, Cosette, Javert, Gavroche e as barricadas de Paris — um romance sobre miséria, compaixão e justiça.", reel: "https://www.instagram.com/reel/DgvpTYGMqzz/", caption: "Jean Valjean passou 19 anos na prisão por roubar um pão. Solto, rejeitado por todos, ele encontra um bispo que lhe diz: \"você não pertence mais ao mal, mas ao bem\".\n\nÉ assim que começa Os miseráveis — um dos maiores romances do século XIX, sobre redenção, compaixão e justiça.\n\nEm Paris, entre Cosette, Javert, Gavroche e as barricadas, Victor Hugo pergunta: o que é a justiça, quando a miséria empurra um homem para o crime?\n\nQual desses trechos te pegou? Me conta nos comentários 👇\n\nO link do livro está na bio.\n\nSegue @margemaberta para mais livros assim.\n\nMúsica: \"Endings\" — Shane Ivers (CC BY 4.0) — https://www.silvermansound.com\n\n#OsMiseráveis #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "Torto arado — Edição comemorativa", author: "Itamar Vieira Junior", category: "Literatura Brasileira", href: "https://link.amazon/B0fgY7u1I", publisher: "Todavia", pages: "280 páginas", isbn: "9786556927190", cover: "https://m.media-amazon.com/images/I/41R5UOW71zL._AC_SL1500_.jpg", copy: "Bibiana e Belonísia, duas irmãs no sertão da Bahia, a terra, o facão, a fé e a luta de uma família de trabalhadores rurais — um romance sobre terra, memória e resistência. Prêmio Jabuti 2020.", reel: "https://www.instagram.com/reel/Dg0tN_CTc4M/", caption: "Nas profundezas do sertão baiano, as irmãs Bibiana e Belonísia encontram uma faca misteriosa na mala da avó — e um acidente na infância muda para sempre a vida das duas.\n\nÉ assim que começa Torto arado — um dos romances brasileiros mais premiados dos últimos anos, sobre terra, memória e resistência.\n\nNa fazenda Água Negra, entre o facão, a fé e a luta pela terra, Itamar Vieira Junior conta o sertão por dentro.\n\nQual desses trechos te pegou? Me conta nos comentários 👇\n\nO link do livro está na bio.\n\nSegue @margemaberta para mais livros assim.\n\nMúsica: \"Moments\" — Shane Ivers (CC BY 4.0) — https://www.silvermansound.com\n\n#TortoArado #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "A Cabeça do Santo", author: "Socorro Acioli", category: "Literatura Brasileira", href: "https://link.amazon/B03zYQAxv", publisher: "Companhia das Letras", pages: "176 páginas", isbn: "9788535923698", cover: "https://covers.openlibrary.org/b/isbn/9788535923698-L.jpg", copy: "Samuel chega a Candeia e encontra abrigo na cabeça inacabada de Santo Antônio, onde escuta pedidos de amor que vão mexer com a vida da cidade.", reel: "https://www.instagram.com/reel/Dgc8GoERUnu/", caption: "Depois de uma longa caminhada, Samuel chega a Candeia e encontra abrigo na cabeça inacabada de Santo Antônio. Ali dentro, começa a escutar os pedidos de amor que as mulheres da cidade fazem ao santo — e isso vai mexer com a vida de todo mundo.\n\nEm A cabeça do santo, Socorro Acioli mistura imaginação, humor e afeto com as privações e fragilidades de seus personagens, num sertão onde o milagre mora ao lado da seca.\n\nO que você pediria, se o santo pudesse ouvir?" },
  { title: "Memórias do subsolo", author: "Fiódor Dostoiévski", category: "Literatura Clássica", href: "https://link.amazon/B00qt7YW8", publisher: "Camelot Editora", pages: "160 páginas", isbn: "9786560950771", cover: "https://konektacommerce.nyc3.cdn.digitaloceanspaces.com/COVER_PACK/memorias-do-subsolo-364808-1.jpeg", copy: "Um homem doente, mau e desagradável confessa, do subsolo, por que não conseguiu se tornar nada: nem mau, nem bom, nem herói, nem inseto.", reel: "https://www.instagram.com/p/DgXjYcJG2dS/", caption: "Sou um homem doente... Um homem mau. Um homem desagradável.\n\nÉ assim que o homem do subsolo se apresenta — e passa o livro inteiro se justificando, se contradizendo e recuando diante das próprias ideias. Em Memórias do subsolo, Dostoiévski cria uma das vozes mais inquietantes da literatura: uma confissão que também é um modo de construir a própria imagem.\n\nQue detalhe da maneira de contar faria você desconfiar de uma voz?" },
  { title: "O Diário de Anne Frank", author: "Anne Frank", category: "Literatura", href: "https://link.amazon/B0782JPLy", publisher: "Via Leitura", pages: "176 páginas", isbn: "9786587034652", cover: "https://img.travessa.com.br/livro/GR/3e/3e4c5b66-5464-4bfd-bc6d-9472c097381d.jpg", copy: "Escrito enquanto Anne vive escondida com a família, um diário que entrou para a história, feito de observações cotidianas, conflitos e perguntas.", reel: "https://www.instagram.com/reel/DgS1AgPIXl2/", caption: "Anne Frank tinha 13 anos quando começou a escrever. Escondida com a família num anexo secreto em Amsterdã, ela registrou no diário os conflitos, os medos e as perguntas de quem tentava sobreviver um dia de cada vez.\n\nPublicado depois da guerra, O Diário de Anne Frank entrou para a história como um dos testemunhos mais humanos do século XX — feito de observações cotidianas, esperança e uma lucidez que atravessa o tempo.\n\nO que uma voz tão jovem ainda tem a nos dizer?" },
  { title: "Flores para Algernon", author: "Daniel Keyes (tradução de Luisa Geisler)", category: "Ficção Científica", href: "https://link.amazon/B06YiOBtf", publisher: "Aleph", pages: "288 páginas", isbn: "9788576573937", cover: "https://m.media-amazon.com/images/I/51kQhhwNCpL._AC_SL1500_.jpg", copy: "Charlie Gordon, um homem com deficiência intelectual, passa por uma cirurgia experimental que multiplica sua inteligência — e descobre que saber mais nem sempre é viver melhor. Prêmio Nebula 1966.", reel: "https://www.instagram.com/reel/DhJwpK5ueuK/", caption: "Charlie Gordon tem 32 anos, QI 68, e um único desejo: ser inteligente.\n\nUma cirurgia experimental promete isso — e, de repente, ele entende tudo. Até o que era melhor não saber.\n\nÉ assim que começa Flores para Algernon — um dos romances mais comoventes sobre inteligência e humanidade, contado nos próprios relatórios de Charlie.\n\nQual desses trechos te pegou? Me conta nos comentários 👇\n\nO link do livro está na bio.\n\nSegue @margemaberta para mais livros assim.\n\nMúsica: \"Depth Of Focus\" — Shane Ivers (CC BY 4.0) — https://www.silvermansound.com\n\n#FloresParaAlgernon #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "O Livro dos 5 Anéis — Edição de Luxo Almofadada", author: "Miyamoto Musashi (tradução de Fábio Kataoka)", category: "Literatura Clássica", href: "https://link.amazon/B065G5F28", publisher: "Editora Garnier", pages: "96 páginas", isbn: "9786584956599", cover: "https://m.media-amazon.com/images/I/414MRobbvqL._AC_SL1500_.jpg", copy: "Em 1645, o samurai invicto Miyamoto Musashi escreveu, numa caverna, o tratado de estratégia que atravessou quatro séculos: cinco livros — Terra, Água, Fogo, Vento e Vazio — sobre vencer fora e dentro de si.", reel: "https://www.instagram.com/reel/DhOyxdVzMIn/", caption: "Você venceria uma luta sem desembainhar a espada?\n\n\"Não faças nada que seja inútil.\"\n\nÉ o primeiro princípio do Livro da Terra — e o ponto de partida de O Livro dos 5 Anéis, o tratado de estratégia que Miyamoto Musashi, o samurai invicto, escreveu em 1645, numa caverna.\n\nTerra, Água, Fogo, Vento e Vazio: cinco livros em um só, sobre vencer fora e dentro de si.\n\nQual desses trechos te pegou? Me conta nos comentários 👇\n\nO link do livro está na bio.\n\nSegue @margemaberta para mais livros assim.\n\nMúsica: \"Zen Garden\" — Shane Ivers (CC BY 4.0) — https://www.silvermansound.com\n\n#OLivroDos5Anéis #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "O sol é para todos", author: "Harper Lee (tradução de Beatriz Horta)", category: "Literatura Estrangeira", href: "https://link.amazon/B04Ql3imr", publisher: "José Olympio", pages: "352 páginas", isbn: "9788503013727", cover: "https://m.media-amazon.com/images/I/51+QcGEG7mL._AC_SL1500_.jpg", copy: "Maycomb, Alabama, anos 1930: pelos olhos de Scout, uma menina de seis anos, acompanhamos seu pai, o advogado Atticus Finch, defender Tom Robinson, um homem negro acusado injustamente — e uma infância que se despede da inocência. Prêmio Pulitzer 1961.", reel: "https://www.instagram.com/reel/DhTwhtcswBX/", caption: "Você defenderia um inocente sabendo que vai perder?\n\nO sol é para todos, de Harper Lee — um clássico sobre justiça, empatia e a perda da inocência, narrado pelos olhos de Scout, uma menina de seis anos em Maycomb, Alabama, nos anos 1930.\n\nOs trechos do reel:\n1. \"Você só consegue entender uma pessoa de verdade quando vê as coisas do ponto de vista dela. Precisa se colocar no lugar dela e dar umas voltas.\"\n2. \"Coragem é fazer uma coisa mesmo estando derrotado antes de começar. E mesmo assim ir até o fim, apesar de tudo.\"\n3. \"Atire em todos os gaios que quiser, se conseguir acertá-los, mas lembre-se: é pecado matar – um rouxinol.\"\n4. \"Essa instituição, senhores, é o Tribunal de Justiça. Para os nossos tribunais todos os homens nasceram iguais.\"\n5. \"A maioria das pessoas é, Scout, quando enfim as conhecemos.\"\n\nQual desses trechos te pegou? Me conta nos comentários 👇\nO link do livro está na bio.\n\n🎵 Música: \"Meditation Impromptu 01\", Kevin MacLeod (incompetech.com), CC BY 4.0\n\n#OSolÉParaTodos #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "De quanta terra precisa um homem? e outras histórias", author: "Liev Tolstói (tradução de Patricia N. Rasmussen)", category: "Literatura Clássica", href: "https://link.amazon/B04pvakas", publisher: "Principis", pages: "96 páginas", isbn: "9786555522372", cover: "https://m.media-amazon.com/images/I/51OQIJNmPUS._AC_SL1500_.jpg", copy: "Pakhom, um camponês, ouve falar de uma terra onde pode ficar com tudo o que conseguir caminhar num dia — e descobre, tarde demais, quanta terra um homem realmente precisa. Quatro contos de Tolstói sobre o que importa na vida.", reel: "https://www.instagram.com/reel/DhBu45lsMp_/", caption: "E se a terra que você tanto quer for exatamente o que te mata?\n\nPakhom é um camponês que só quer um pouco mais de terra. Só um pouco mais. E mais um pouco.\n\nAté o dia em que lhe oferecem toda a terra que ele conseguir caminhar do nascer ao pôr do sol — por mil rublos.\n\nÉ assim que começa De quanta terra precisa um homem?, de Liev Tolstói — uma fábula curta e perfeita sobre ambição, terra e o preço de querer sempre mais.\n\nQual desses trechos te pegou? Me conta nos comentários 👇\n\nO link do livro está na bio.\n\nSegue @margemaberta para mais livros assim.\n\nMúsica: \"Achaidh Cheide\" — Kevin MacLeod (CC BY 3.0) — https://incompetech.com\n\n#Tolstoi #DeQuantaTerraPrecisaUmHomem #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "Mentiras perdoáveis", author: "Jacqueline Winspear (tradução de Nina Schipper)", category: "Literatura Estrangeira", href: "https://link.amazon/B0iSiV91t", publisher: "Arqueiro", pages: "352 páginas", isbn: "9786555653816", cover: "https://m.media-amazon.com/images/I/51Z7kPO7CJL._SL1000_.jpg", copy: "Londres, setembro de 1930. Em seu leito de morte, lady Agnes Lawton pede ao marido que descubra o paradeiro do filho Ralph, dado como morto na Primeira Guerra. A psicóloga e investigadora Maisie Dobbs aceita provar que ele morreu — e volta à França, onde precisa enfrentar os próprios traumas dos tempos de enfermeira.", reel: "https://www.instagram.com/reel/DhY56zbJDNI/", caption: "E se a pessoa que você procura não quiser ser encontrada?\n\n📖 Mentiras perdoáveis, de Jacqueline Winspear\n\nLondres, setembro de 1930. Uma detetive que lê o passado nas pessoas — e um filho dado como morto na guerra que talvez não tenha morrido.\n\nQual desses trechos te pegou? Me conta nos comentários 👇\nO link do livro está na bio.\n\n🎵 Música: \"Evening Melodrama\", Kevin MacLeod (incompetech.com), CC BY 4.0\n\n#livros #leitores #literatura #frasesinspiradoras #reflexão #maisiedobbs" },
  { title: "Melhor do que nos filmes", author: "Lynn Painter (tradução de Alessandra Esteche)", category: "Romance", href: "https://link.amazon/B0c8g4tTQ", publisher: "Intrínseca", pages: "352 páginas", isbn: "9786555607284", cover: "https://m.media-amazon.com/images/P/6555607289.01._SCLZZZZZZZ_SX500_.jpg", copy: "Liz Buxbaum, romântica incurável e viciada em comédias românticas, faz um acordo com Wes Bennett, o vizinho irritante, para conquistar Michael, o amor de infância que voltou à cidade — e descobre que o final feliz pode estar onde ela menos esperava. Fenômeno do TikTok.", reel: "https://www.instagram.com/reel/DhgpFnBzHAa/", caption: "E se o amor da sua vida não seguir o roteiro?\n\nMelhor do que nos filmes, de Lynn Painter — uma comédia romântica sobre uma garota viciada em filmes, um vizinho irritante e um final feliz que não estava no roteiro.\n\nOs trechos do reel:\n1. \"Charme e intriga satisfazem só até certo ponto, Libby Loo. Essas coisas sempre perdem o sentido, por isso você nunca, jamais deve escolher o bad boy.\"\n2. \"Pois é… tenho um fascínio meio nerd por trilhas sonoras de filmes.\"\n3. \"Por algum motivo, passei muito tempo sem perceber que Wes era bonito, engraçado e inteligente, e a única pessoa com quem eu conseguia ser cem por cento eu mesma.\"\n4. \"Foi perfeito demais, nada pode estragar. Boa noite.\"\n5. \"Minha herança foi a percepção de que o amor está sempre no ar, é sempre uma possibilidade, e sempre vale a pena.\"\n\nQual desses trechos te pegou? Me conta nos comentários 👇\nO link do livro está na bio.\n\n🎵 Música: \"Carefree\", Kevin MacLeod (incompetech.com), CC BY 4.0\n\n#MelhorDoQueNosFilmes #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "O Hobbit", author: "J. R. R. Tolkien (tradução de Reinaldo José Lopes)", category: "Fantasia", href: "https://link.amazon/B064TelGm", publisher: "HarperCollins", pages: "336 páginas", isbn: "9788595084742", cover: "https://m.media-amazon.com/images/I/511+-lOOtsL._SY1000_.jpg", copy: "Bilbo Bolseiro, um hobbit que ama o conforto, é arrastado por Gandalf e treze anãos numa jornada até a Montanha Solitária para retomar o tesouro guardado pelo dragão Smaug — e volta de lá outra pessoa. A porta de entrada para a Terra-média.", reel: "https://www.instagram.com/reel/Dhlw8qcPQgE/", caption: "Você sairia de casa sem lenço, sem mapa e sem hora pra voltar?\n\nO Hobbit, de J. R. R. Tolkien — Bilbo Bolseiro, um hobbit que ama o conforto, é arrastado por Gandalf e treze anãos numa jornada até a Montanha Solitária para retomar o tesouro guardado pelo dragão Smaug — e volta de lá outra pessoa.\n\nOs trechos do reel:\n1. \"Numa toca no chão vivia um hobbit. Era uma toca de hobbit, e isso significa conforto.\"\n2. \"Bom dia! Não queremos nenhuma aventura por aqui, obrigado!\"\n3. \"O que tem raiz mas ninguém vê, sobe a não mais poder, vence a árvore mais alta, mas o crescer lhe falta?\"\n4. \"Nunca ria de dragões vivos, Bilbo, seu tonto!\"\n5. \"Se mais de nós dessem valor à comida, à alegria e às canções acima do ouro entesourado, este seria um mundo mais feliz.\"\n\nQual desses trechos te pegou? Me conta nos comentários 👇\nEnvia para alguém que precisa ler isto.\nO link do livro está na bio.\nSegue @margemaberta — 5 livros para o que você estiver sentindo, todo domingo.\n\n🎵 Música: \"Morgana Rides\", Kevin MacLeod (incompetech.com), CC BY 4.0\n\n#OHobbit #livros #leitores #literatura #frasesinspiradoras #reflexão" },
  { title: "O problema dos três corpos: O livro que inspirou a série da Netflix", author: "Cixin Liu (tradução de Leonardo Alves)", category: "Ficção Científica", href: "https://link.amazon/B03KQ7rCk", publisher: "Suma", pages: "320 páginas", isbn: "9788556510204", cover: "https://m.media-amazon.com/images/I/81JEoeOD+4L._SL1500_.jpg", copy: "China, 1967. Ye Wenjie envia um sinal ao espaço e recebe um aviso: \"Não respondam\". Quarenta anos depois, a ciência parece ruir e uma frota alienígena já vem a caminho — o primeiro livro da trilogia que inspirou a série da Netflix. Prêmio Hugo 2015.", reel: "https://www.instagram.com/reel/Dhq7qCQvjgb/", caption: "E se as leis da física começassem a mentir para você?\n\nChina, 1967. Uma astrofísica envia um sinal ao espaço — e recebe um aviso: \"Não respondam\".\n\nEla responde mesmo assim.\n\nQuarenta anos depois, físicos se suicidam, a ciência parece ruir e uma frota alienígena já está a caminho da Terra. É assim que começa O problema dos três corpos, de Cixin Liu — o primeiro livro de um autor não anglófono a vencer o Hugo de melhor romance.\n\nQual desses trechos te pegou? Me conta nos comentários 👇\n\nO link do livro está na bio.\n\nSegue @margemaberta para mais livros assim.\n\nMúsica: \"Thunder Dreams\" — Kevin MacLeod (CC BY 4.0) — https://incompetech.com\n\n#OProblemaDosTresCorpos #livros #leitores #literatura #frasesinspiradoras #reflexão" },
];

const catalog = document.querySelector(".catalog");
const searchInput = catalog && catalog.querySelector("[data-query]");
const categorySelect = catalog && catalog.querySelector("[data-category-select]");
const categoryChips = catalog && catalog.querySelector("[data-category-chips]");
const bookGrid = catalog && catalog.querySelector("[data-grid]");
const resultCount = catalog && catalog.querySelector("[data-count]");
const emptyState = catalog && catalog.querySelector("[data-empty]");
const clearButton = catalog && catalog.querySelector("[data-clear]");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function normalize(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
}

if (catalog && searchInput && categorySelect && categoryChips && bookGrid) {
  const categories = Array.from(new Set(books.map((book) => book.category)));
  const state = { category: "all" };

  categorySelect.innerHTML = '<option value="all">Todas as categorias</option>' +
    categories.map((category) => '<option value="' + escapeHtml(category) + '">' + escapeHtml(category) + '</option>').join("");

  categoryChips.innerHTML = '<button type="button" class="category-chip" data-category="all" aria-pressed="true">Todas <span class="category-count">' + books.length + '</span></button>' +
    categories.map((category) => {
      const count = books.filter((book) => book.category === category).length;
      return '<button type="button" class="category-chip" data-category="' + escapeHtml(category) + '" aria-pressed="false">' +
        escapeHtml(category) + ' <span class="category-count">' + count + '</span></button>';
    }).join("");

  function cardMarkup(book, index) {
    const title = escapeHtml(book.title);
    const hasReel = Boolean(book.reel);
    return '<article class="book-card">' +
      '<button type="button" class="book-cover" data-open-book="' + index + '" aria-label="Abrir detalhes de ' + title + '">' +
      '<img loading="lazy" src="' + escapeHtml(book.cover) + '" alt="Capa de ' + title + '">' +
      (hasReel ? '<span class="book-reel-badge">▶ Reel</span>' : '') +
      '</button>' +
      '<div class="book-info"><p class="book-category">' + escapeHtml(book.category) + '</p>' +
      '<h2>' + title + '</h2><p class="book-author">' + escapeHtml(book.author) + '</p>' +
      (book.publisher && book.pages && book.isbn ? '<p class="book-edition">' + escapeHtml(book.publisher) + ' · ' + escapeHtml(book.pages) + ' · ISBN ' + escapeHtml(book.isbn) + '</p>' : '') +
      (book.copy ? '<p class="book-copy">' + escapeHtml(book.copy) + '</p>' : '') +
      '<a class="book-amazon" href="' + escapeHtml(book.href) + '" target="_blank" rel="noopener noreferrer">Comprar na Amazon</a></div>' +
      '</article>';
  }

  function applyFilters() {
    const query = normalize(searchInput.value.trim());
    const shownBooks = books
      .map((book, index) => ({ book, index }))
      .filter(({ book }) => {
        const matchesQuery = !query || normalize([book.title, book.author, book.category, book.publisher, book.pages, book.isbn, book.copy].filter(Boolean).join(" ")).includes(query);
        const matchesCategory = state.category === "all" || book.category === state.category;
        return matchesQuery && matchesCategory;
      });

    bookGrid.innerHTML = shownBooks.map(({ book, index }) => cardMarkup(book, index)).join("");
    bookGrid.querySelectorAll(".book-cover img").forEach((image) => {
      image.addEventListener("error", () => {
        const fallback = document.createElement("span");
        fallback.className = "cover-missing";
        fallback.textContent = "Capa indisponível";
        image.replaceWith(fallback);
      }, { once: true });
    });

    if (resultCount) resultCount.textContent = shownBooks.length + (shownBooks.length === 1 ? " livro encontrado" : " livros encontrados");
    if (emptyState) emptyState.classList.toggle("is-visible", shownBooks.length === 0);
    categorySelect.value = state.category;
    categoryChips.querySelectorAll("[data-category]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.category === state.category));
    });
  }

  searchInput.addEventListener("input", applyFilters);
  categorySelect.addEventListener("change", () => {
    state.category = categorySelect.value;
    applyFilters();
  });
  categoryChips.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = button.dataset.category;
    applyFilters();
  });
  if (clearButton) clearButton.addEventListener("click", () => {
    searchInput.value = "";
    state.category = "all";
    applyFilters();
    searchInput.focus();
  });

  function sizeReelFrame(frame) {
    const width = frame.clientWidth;
    if (!width) return;
    const factor = frame.dataset.reelUrl.includes("/p/") ? 1.3 : 1.78;
    let height = Math.round(170 + width * factor);
    if (window.innerWidth > 700) {
      height = Math.min(height, Math.round(window.innerHeight * 0.86));
    }
    frame.style.height = height + "px";
  }

  function loadReel(media) {
    const reel = media.querySelector("[data-reel]");
    if (!reel || reel.dataset.loaded === "true") return;
    reel.dataset.loaded = "true";
    const url = reel.dataset.reel;
    const frame = document.createElement("iframe");
    frame.className = "book-reel-frame";
    frame.dataset.reelUrl = url;
    frame.src = url.replace(/\/?$/, "/") + "embed/";
    frame.title = "Reel do livro no Instagram";
    frame.loading = "lazy";
    frame.allowFullscreen = true;
    frame.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
    frame.setAttribute("scrolling", "no");
    frame.addEventListener("load", () => sizeReelFrame(frame));
    reel.textContent = "";
    reel.appendChild(frame);
    sizeReelFrame(frame);
  }

  let reelResizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(reelResizeTimer);
    reelResizeTimer = setTimeout(() => {
      document.querySelectorAll(".book-reel-frame").forEach(sizeReelFrame);
    }, 150);
  });

  function showSlide(media, index) {
    const slides = media.querySelectorAll("[data-slide]");
    const dots = media.querySelectorAll("[data-media-dot]");
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === index));
    if (index === 1) loadReel(media);
  }

  let popupOverlay = null;
  let popupTrigger = null;

  function closeBookPopup() {
    if (!popupOverlay) return;
    popupOverlay.remove();
    popupOverlay = null;
    document.body.style.overflow = "";
    if (popupTrigger) {
      popupTrigger.focus();
      popupTrigger = null;
    }
  }

  function cleanCaption(text) {
    const kept = [];
    text.split("\n").forEach((rawLine) => {
      let line = rawLine.trim();
      if (!line) {
        kept.push("");
        return;
      }
      if (/^#\S+(\s+#\S+)*$/.test(line)) return;
      if (/link.*\bbio\b/i.test(line)) return;
      if (/comenta quero/i.test(line) || /\bna DM\b/i.test(line)) return;
      if (/^segue @/i.test(line)) return;
      if (/^🔖?\s*salve (esse|este) post/i.test(line)) return;
      if (/^🔖?\s*salve para voltar/i.test(line)) return;
      line = line.replace(/\s*Me conta nos comentários.*$/i, "");
      line = line.replace(/\s*Salve para reler\.?\s*📖?$/i, "");
      const salveConte = line.match(/^🔖\s*Salve para ler e conte:\s*(.+)$/i);
      if (salveConte) {
        const rest = salveConte[1];
        line = rest.charAt(0).toUpperCase() + rest.slice(1);
      }
      kept.push(line);
    });
    return kept.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  function openBookPopup(book, trigger) {
    closeBookPopup();
    popupTrigger = trigger || null;
    const title = escapeHtml(book.title);
    const hasReel = Boolean(book.reel);
    const startSlide = hasReel ? 1 : 0;
    const coverSlide = '<div class="book-popup-cover"><img src="' + escapeHtml(book.cover) + '" alt="Capa de ' + title + '"></div>';
    const reelSlide = hasReel ?
      '<div class="book-reel" data-reel="' + escapeHtml(book.reel) + '" data-loaded="false">' +
      '<p class="book-reel-placeholder">Assista ao reel deste livro no Instagram</p>' +
      '<a class="book-reel-link" href="' + escapeHtml(book.reel) + '" target="_blank" rel="noopener noreferrer">Ver no Instagram</a>' +
      '</div>' : "";
    const arrows = hasReel ?
      '<button type="button" class="book-media-arrow book-media-prev" data-media-prev aria-label="Mídia anterior">‹</button>' +
      '<button type="button" class="book-media-arrow book-media-next" data-media-next aria-label="Próxima mídia">›</button>' : "";
    const dots = hasReel ?
      '<div class="book-media-dots" role="group" aria-label="Mídias de ' + title + '">' +
      '<button type="button" class="book-media-dot" data-media-dot="0" aria-label="Ver capa"></button>' +
      '<button type="button" class="book-media-dot" data-media-dot="1" aria-label="Ver reel"></button>' +
      '</div>' : "";
    const captionHtml = book.caption ?
      '<div class="book-popup-caption">' + escapeHtml(cleanCaption(book.caption)).replace(/\n/g, "<br>") + '</div>' :
      (book.copy ? '<p class="book-popup-copy">' + escapeHtml(book.copy) + '</p>' : "");

    const overlay = document.createElement("div");
    overlay.className = "book-popup-overlay";
    overlay.innerHTML =
      '<div class="book-popup" role="dialog" aria-modal="true" aria-label="Detalhes de ' + title + '">' +
      '<button type="button" class="book-popup-close" data-popup-close aria-label="Fechar">×</button>' +
      '<div class="book-popup-media" data-media>' +
      '<div class="book-media-track">' +
      '<div class="book-media-slide" data-slide="0">' + coverSlide + '</div>' +
      (hasReel ? '<div class="book-media-slide" data-slide="1">' + reelSlide + '</div>' : '') +
      arrows +
      '</div>' + dots +
      '</div>' +
      '<div class="book-popup-info">' +
      '<p class="book-category">' + escapeHtml(book.category) + '</p>' +
      '<h2>' + title + '</h2>' +
      '<p class="book-author">' + escapeHtml(book.author) + '</p>' +
      (book.publisher && book.pages && book.isbn ? '<p class="book-edition">' + escapeHtml(book.publisher) + ' · ' + escapeHtml(book.pages) + ' · ISBN ' + escapeHtml(book.isbn) + '</p>' : '') +
      captionHtml +
      '<a class="book-amazon" href="' + escapeHtml(book.href) + '" target="_blank" rel="noopener noreferrer">Comprar na Amazon</a>' +
      '</div>' +
      '</div>';

    overlay.addEventListener("click", (event) => {
      if (event.target === overlay || event.target.closest("[data-popup-close]")) {
        closeBookPopup();
        return;
      }
      const media = overlay.querySelector("[data-media]");
      const slides = media.querySelectorAll("[data-slide]");
      if (slides.length < 2) return;
      const current = Array.from(slides).findIndex((slide) => slide.classList.contains("is-active"));
      if (event.target.closest("[data-media-prev]")) {
        showSlide(media, (current - 1 + slides.length) % slides.length);
      } else if (event.target.closest("[data-media-next]")) {
        showSlide(media, (current + 1) % slides.length);
      } else if (event.target.closest("[data-media-dot]")) {
        showSlide(media, Number(event.target.closest("[data-media-dot]").dataset.mediaDot));
      }
    });

    document.body.appendChild(overlay);
    popupOverlay = overlay;
    document.body.style.overflow = "hidden";

    const popupCoverImg = overlay.querySelector(".book-popup-cover img");
    if (popupCoverImg) {
      popupCoverImg.addEventListener("error", () => {
        const fallback = document.createElement("span");
        fallback.className = "cover-missing";
        fallback.textContent = "Capa indisponível";
        popupCoverImg.replaceWith(fallback);
      }, { once: true });
    }

    showSlide(overlay.querySelector("[data-media]"), startSlide);
    overlay.querySelector("[data-popup-close]").focus();
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && popupOverlay) closeBookPopup();
  });

  bookGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open-book]");
    if (!button) return;
    const book = books[Number(button.dataset.openBook)];
    if (book) openBookPopup(book, button);
  });

  applyFilters();
}
