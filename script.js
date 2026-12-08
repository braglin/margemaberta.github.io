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
  { title: "O Alquimista", author: "Paulo Coelho", category: "Literatura Brasileira", href: "https://link.amazon/B0fd1gKy0", cover: "https://m.media-amazon.com/images/P/8584395768.01._SCLZZZZZZZ_SX500_.jpg" },
  { title: "O jogador", author: "Fiódor Dostoiévski", category: "Literatura Clássica", href: "https://link.amazon/B0hO2WnFI", publisher: "Principis", pages: "160 páginas", isbn: "9786550973551", cover: "https://m.media-amazon.com/images/I/71K9SUr-adL._SL1500_.jpg", copy: "Uma aposta nunca fica só na mesa. Em O jogador, Dostoiévski transforma o fascínio pelo acaso e a compulsão em um retrato psicológico intenso." },
  { title: "Crime e Castigo — edição luxo, capa dura", author: "Fiódor Dostoiévski", category: "Literatura Clássica", href: "https://link.amazon/B03tskvTX", cover: "https://m.media-amazon.com/images/I/71T0vj22qyL._SL1200_.jpg" },
  { title: "Grande sertão: veredas (Edição especial 70 anos)", author: "João Guimarães Rosa", category: "Literatura", href: "https://link.amazon/B0fHRi0MH", cover: "https://m.media-amazon.com/images/I/91mSqSRWh9L._SL1500_.jpg" },
  { title: "Tabacaria", author: "Fernando Pessoa e Álvaro de Campos", category: "Literatura", href: "https://link.amazon/B0eqswz6j", cover: "https://m.media-amazon.com/images/I/61t6ZwnZnBL._SL1000_.jpg" },
  { title: "O conde de Monte Cristo: edição bolso de luxo (Clássicos Zahar)", author: "Alexandre Dumas", category: "Literatura Clássica", href: "https://link.amazon/B073PLJr9", cover: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81ZswN9PVPL._SL1500_.jpg" },
  { title: "Eu, Robô", author: "Isaac Asimov", category: "Ficção Científica", href: "https://link.amazon/B0hLa6GVB", cover: "https://m.media-amazon.com/images/I/61ooZHl+CTL._SY522_.jpg" },
  { title: "Os Irmãos Karamazov", author: "Fiódor Dostoiévski", category: "Literatura Clássica", href: "https://link.amazon/B08Z0e625", cover: "https://m.media-amazon.com/images/I/81yLmLYadkL._SY522_.jpg" },
  { title: "Duna", author: "Frank Herbert", category: "Ficção Científica", href: "https://link.amazon/B03WcyuAm", cover: "https://m.media-amazon.com/images/I/81zN7udGRUL._SY522_.jpg" },
  { title: "Vidas Secas", author: "Graciliano Ramos", category: "Literatura Brasileira", href: "https://link.amazon/B02lsaAKw", cover: "https://m.media-amazon.com/images/I/61UQJAGf5hL._SY522_.jpg" },
  { title: "A Morte de Ivan Ilitch", author: "Liev Tolstói", category: "Literatura Clássica", href: "https://link.amazon/B0aJaUIKF", cover: "https://m.media-amazon.com/images/I/61zgVBVoqqL._SY522_.jpg" },
  { title: "Dom Quixote de La Mancha", author: "Miguel de Cervantes", category: "Literatura Clássica", href: "https://link.amazon/B08LhTjQN", cover: "https://m.media-amazon.com/images/I/81XC3IE0biL._SY522_.jpg" },
  { title: "A última carta", author: "Rebecca Yarros", category: "Romance", href: "https://link.amazon/B01VwTfCp", cover: "https://m.media-amazon.com/images/I/81NjNkmjBqL._SY522_.jpg" },
  { title: "A Biblioteca da Meia-Noite", author: "Matt Haig", category: "Literatura", href: "https://link.amazon/B00RsH1OR", cover: "https://m.media-amazon.com/images/I/61efXnGAjeL._AC_SX679_.jpg" },
  { title: "Manual de Epicteto", author: "Epicteto", category: "Filosofia", href: "https://link.amazon/B0jaBVrWE", cover: "https://m.media-amazon.com/images/I/41mn5iCCQsL._SY445_SX342_ML2_.jpg" },
  { title: "Noites Brancas", author: "Fiódor Dostoiévski", category: "Literatura", href: "https://link.amazon/B0hu7zr4D", cover: "https://m.media-amazon.com/images/I/91WuvposcCL._AC_SL1500_.jpg" },
  { title: "A estranha na cama", author: "Raphael Montes", category: "Literatura Erotica", href: "https://link.amazon/B09ki0yqb", cover: "https://m.media-amazon.com/images/I/71YSm7ehYqL._AC_UF1000,1000_QL80_FMwebp_.jpg" },
  { title: "A metamorfose", author: "Franz Kafka", category: "Literatura Clássica", href: "https://link.amazon/B0abFnOI1", cover: "https://m.media-amazon.com/images/I/71neJqQwTjL._SL1144_.jpg" },
  { title: "Verity", author: "Colleen Hoover", category: "Policial, Suspense e Mistério", href: "https://link.amazon/B03PprFcv", cover: "https://m.media-amazon.com/images/I/51ABRx3d7GL._SY445_SX342_ML2_.jpg" },
  { title: "O Pequeno Príncipe", author: "Antoine de Saint-Exupéry", category: "Fantasia", href: "https://link.amazon/B09oz4h6K", cover: "https://m.media-amazon.com/images/I/41RO433P6VL._SX342_SY445_ML2_.jpg" },
  { title: "Meditações", author: "Marco Aurélio", category: "Filosofia", href: "https://a.co/d/04a1Z5AQ", cover: "https://m.media-amazon.com/images/I/41dSunJl10L._SY445_SX342_QL70_ML2_.jpg" },
  { title: "Dom Casmurro", author: "Machado de Assis", category: "Literatura Brasileira", href: "https://link.amazon/B0aKjViIF", cover: "https://m.media-amazon.com/images/I/713toqhfH8L._SY385_.jpg" },
  { title: "1984", author: "George Orwell", category: "Ficção Científica Distópico", href: "https://link.amazon/B0gCU2gpV", cover: "https://m.media-amazon.com/images/I/61hAKXNgRpL._SY385_.jpg" },
  { title: "A Sociedade do Anel", author: "J. R. R. Tolkien", category: "Fantasia", href: "https://link.amazon/B0b03XCgX", cover: "https://m.media-amazon.com/images/I/81hCVEC0ExL._SY466_.jpg" },
  { title: "A Arte da Guerra", author: "Sun Tzu", category: "Literatura Clássica", href: "https://link.amazon/B03iYtUzS", publisher: "Editora Garnier", pages: "80 páginas", isbn: "9786584956230", cover: "https://http2.mlstatic.com/D_NQ_NP_764775-MLA117883296963_092026-O.webp", copy: "Um tratado milenar sobre estratégia: vencer sem lutar, conhecer a si mesmo e ao adversário, e transformar inteligência em vitória." },
  { title: "A hora da estrela — Edição comemorativa", author: "Clarice Lispector", category: "Literatura Brasileira", href: "https://link.amazon/B05MSEpUW", publisher: "Rocco", pages: "88 páginas", isbn: "9786555320350", cover: "https://m.media-amazon.com/images/I/51BofHhKUEL._AC_SL1500_.jpg", copy: "Macabéa, 19 anos, datilógrafa alagoana no Rio, quase invisível para o mundo — até que, na hora da morte, ela enfim se vê. Último livro publicado em vida por Clarice Lispector." },
  { title: "Cem anos de solidão", author: "Gabriel García Márquez", category: "Literatura Clássica", href: "https://link.amazon/B0hTfFWY1", publisher: "Record", pages: "448 páginas", isbn: "9788501012074", cover: "https://m.media-amazon.com/images/I/515cVYLIP9L._AC_SL1500_.jpg", copy: "Macondo, uma aldeia fundada pela família Buendía, e cem anos de uma estirpe — guerras, amores, profecias, chuvas e esquecimento — em que o fantástico acontece como se fosse cotidiano. Nobel de Literatura 1982." },
  { title: "Os miseráveis", author: "Victor Hugo (texto adaptado de Júlio Emílio Braz)", category: "Literatura Clássica", href: "https://link.amazon/B04B2ZwDa", publisher: "Principis", pages: "208 páginas", isbn: "9786555520811", cover: "https://m.media-amazon.com/images/I/41tVmaj+ffL._AC_SL1500_.jpg", copy: "Jean Valjean, um ex-presidiário em busca de redenção, o bispo que lhe dá uma segunda chance, Cosette, Javert, Gavroche e as barricadas de Paris — um romance sobre miséria, compaixão e justiça." },
  { title: "Torto arado — Edição comemorativa", author: "Itamar Vieira Junior", category: "Literatura Brasileira", href: "https://link.amazon/B0fgY7u1I", publisher: "Todavia", pages: "280 páginas", isbn: "9786556927190", cover: "https://m.media-amazon.com/images/I/41R5UOW71zL._AC_SL1500_.jpg", copy: "Bibiana e Belonísia, duas irmãs no sertão da Bahia, a terra, o facão, a fé e a luta de uma família de trabalhadores rurais — um romance sobre terra, memória e resistência. Prêmio Jabuti 2020." },
  { title: "A Cabeça do Santo", author: "Socorro Acioli", category: "Literatura Brasileira", href: "https://link.amazon/B03zYQAxv", publisher: "Companhia das Letras", pages: "176 páginas", isbn: "9788535923698", cover: "https://covers.openlibrary.org/b/isbn/9788535923698-L.jpg", copy: "Samuel chega a Candeia e encontra abrigo na cabeça inacabada de Santo Antônio, onde escuta pedidos de amor que vão mexer com a vida da cidade." },
  { title: "Memórias do subsolo", author: "Fiódor Dostoiévski", category: "Literatura Clássica", href: "https://link.amazon/B00qt7YW8", publisher: "Camelot Editora", pages: "160 páginas", isbn: "9786560950771", cover: "https://konektacommerce.nyc3.cdn.digitaloceanspaces.com/COVER_PACK/memorias-do-subsolo-364808-1.jpeg", copy: "Um homem doente, mau e desagradável confessa, do subsolo, por que não conseguiu se tornar nada: nem mau, nem bom, nem herói, nem inseto." },
  { title: "O Diário de Anne Frank", author: "Anne Frank", category: "Literatura", href: "https://link.amazon/B0782JPLy", publisher: "Via Leitura", pages: "176 páginas", isbn: "9786587034652", cover: "https://img.travessa.com.br/livro/GR/3e/3e4c5b66-5464-4bfd-bc6d-9472c097381d.jpg", copy: "Escrito enquanto Anne vive escondida com a família, um diário que entrou para a história, feito de observações cotidianas, conflitos e perguntas." },
  { title: "Flores para Algernon", author: "Daniel Keyes (tradução de Luisa Geisler)", category: "Ficção Científica", href: "https://link.amazon/B06YiOBtf", publisher: "Aleph", pages: "288 páginas", isbn: "9788576573937", cover: "https://m.media-amazon.com/images/I/51kQhhwNCpL._AC_SL1500_.jpg", copy: "Charlie Gordon, um homem com deficiência intelectual, passa por uma cirurgia experimental que multiplica sua inteligência — e descobre que saber mais nem sempre é viver melhor. Prêmio Nebula 1966." },
  { title: "O Livro dos 5 Anéis — Edição de Luxo Almofadada", author: "Miyamoto Musashi (tradução de Fábio Kataoka)", category: "Literatura Clássica", href: "https://link.amazon/B065G5F28", publisher: "Editora Garnier", pages: "96 páginas", isbn: "9786584956599", cover: "https://m.media-amazon.com/images/I/414MRobbvqL._AC_SL1500_.jpg", copy: "Em 1645, o samurai invicto Miyamoto Musashi escreveu, numa caverna, o tratado de estratégia que atravessou quatro séculos: cinco livros — Terra, Água, Fogo, Vento e Vazio — sobre vencer fora e dentro de si." },
  { title: "O sol é para todos", author: "Harper Lee (tradução de Beatriz Horta)", category: "Literatura Estrangeira", href: "https://link.amazon/B04Ql3imr", publisher: "José Olympio", pages: "352 páginas", isbn: "9788503013727", cover: "https://m.media-amazon.com/images/I/51+QcGEG7mL._AC_SL1500_.jpg", copy: "Maycomb, Alabama, anos 1930: pelos olhos de Scout, uma menina de seis anos, acompanhamos seu pai, o advogado Atticus Finch, defender Tom Robinson, um homem negro acusado injustamente — e uma infância que se despede da inocência. Prêmio Pulitzer 1961." },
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

  function cardMarkup(book) {
    const title = escapeHtml(book.title);
    return '<article class="book-card">' +
      '<a class="book-cover" href="' + escapeHtml(book.href) + '" target="_blank" rel="noopener noreferrer" aria-label="Ver ' + title + ' na Amazon">' +
      '<img loading="lazy" src="' + escapeHtml(book.cover) + '" alt="Capa de ' + title + '">' +
      '</a>' +
      '<div class="book-info"><p class="book-category">' + escapeHtml(book.category) + '</p>' +
      '<h2>' + title + '</h2><p class="book-author">' + escapeHtml(book.author) + '</p>' +
      (book.publisher && book.pages && book.isbn ? '<p class="book-edition">' + escapeHtml(book.publisher) + ' · ' + escapeHtml(book.pages) + ' · ISBN ' + escapeHtml(book.isbn) + '</p>' : '') +
      (book.copy ? '<p class="book-copy">' + escapeHtml(book.copy) + '</p>' : '') + '</div>' +
      '</article>';
  }

  function applyFilters() {
    const query = normalize(searchInput.value.trim());
    const shownBooks = books.filter((book) => {
      const matchesQuery = !query || normalize([book.title, book.author, book.category, book.publisher, book.pages, book.isbn, book.copy].filter(Boolean).join(" ")).includes(query);
      const matchesCategory = state.category === "all" || book.category === state.category;
      return matchesQuery && matchesCategory;
    });

    bookGrid.innerHTML = shownBooks.map(cardMarkup).join("");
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

  applyFilters();
}
