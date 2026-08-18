/* ============================================================
   CAPANNONE — cardápio (dados e fotos reais do cardápio digital)
   Preços das pizzas: tamanho grande (8 fatias, até 2 sabores)
   ============================================================ */

const WHATS = "5511944633293";

const orderLink = (item) =>
  `https://wa.me/${WHATS}?text=${encodeURIComponent(`Olá! Gostaria de pedir: ${item} 🍕`)}`;

const MENU = {
  salgadas: {
    note: "Preços da pizza grande (8 fatias, até 2 sabores). Broto (4 fatias) a partir de R$ 36.",
    items: [
      { n: "Mussarela", d: "Mussarela, orégano, azeitonas e molho de tomate artesanal", p: 69, img: "mussarela" },
      { n: "Calabresa", d: "Calabresa, cebola, orégano, azeitonas e molho de tomate artesanal", p: 69, star: true, img: "calabresa" },
      { n: "Bella Marinara", d: "Muito molho de tomate, alho, parmesão ralado e manjericão", p: 54, img: "bella-marinara" },
      { n: "Margherita", d: "Mussarela, rodelas de tomate, manjericão, orégano e molho artesanal", p: 74, star: true, img: "margherita" },
      { n: "Napolitana", d: "Mussarela, parmesão, rodelas de tomate, orégano e molho artesanal", p: 74, img: "napolitana" },
      { n: "Alho", d: "Mussarela, alho frito, orégano, azeitonas e molho de tomate artesanal", p: 74, img: "alho" },
      { n: "Bauru", d: "Presunto, mussarela, rodelas de tomate, orégano e molho artesanal", p: 74, img: "bauru" },
      { n: "Florença", d: "Mussarela, abobrinha, parmesão, manjericão e molho artesanal", p: 74, img: "florenca" },
      { n: "Argentina", d: "Mussarela, muita cebola, orégano, azeitonas e molho artesanal", p: 76, img: "argentina" },
      { n: "Temperada da Casa", d: "Bacon, calabresa, cebola, tomate, orégano e molho artesanal", p: 76, img: "temperada-da-casa" },
      { n: "Baiana", d: "Mussarela, calabresa, ovos, pimenta calabresa e molho artesanal", p: 78, img: "baiana" },
      { n: "2 Queijos", d: "Mussarela, Catupiry® Original, orégano, azeitonas e molho artesanal", p: 81, img: "2-queijos" },
      { n: "Calabresa com Catupiry", d: "Calabresa, Catupiry® Original, cebola, orégano e molho artesanal", p: 81, img: "calabresa-com-catupiry" },
      { n: "Frango com Catupiry", d: "Frango, Catupiry® Original, orégano, azeitonas e molho artesanal", p: 81, star: true, img: "frango-com-catupiry" },
      { n: "Frango com Mussarela", d: "Frango, mussarela, orégano, azeitonas e molho artesanal", p: 81, img: "frango-com-mussarela" },
      { n: "Lombo com Catupiry", d: "Lombo, Catupiry® Original, azeitonas, orégano e molho artesanal", p: 81, img: "lombo-com-catupiry" },
      { n: "Lombo com Mussarela", d: "Lombo, mussarela, azeitonas, orégano e molho artesanal", p: 81, img: "lombo-com-mussarela" },
      { n: "Milho com Catupiry", d: "Milho, Catupiry® Original, orégano, azeitonas e molho artesanal", p: 81, img: "milho-com-catupiry" },
      { n: "Milho com Mussarela", d: "Milho, mussarela, orégano, azeitonas e molho artesanal", p: 81, img: "milho-com-mussarela" },
      { n: "Rúcula com Tomate Seco", d: "Mussarela, rúcula, tomate seco e parmesão polvilhado", p: 81, img: "rucula-com-tomate-seco" },
      { n: "Toscana", d: "Mussarela, calabresa, orégano, azeitonas e molho artesanal", p: 81, img: "toscana" },
      { n: "Bacon", d: "Bacon, mussarela, orégano, azeitonas e molho de tomate artesanal", p: 82, img: "bacon" },
      { n: "3 Queijos", d: "Mussarela, Catupiry® Original, parmesão, orégano e molho artesanal", p: 85, img: "3-queijos" },
      { n: "Bianca", d: "Creme de leite, mussarela, Catupiry® e provolone (sem molho de tomate)", p: 85, img: "bianca" },
      { n: "Brócolis com Bacon", d: "Mussarela, Catupiry®, brócolis, bacon e alho frito", p: 85, img: "brocolis-com-bacon" },
      { n: "Caipira", d: "Frango, Catupiry® Original, milho, bacon e molho artesanal", p: 85, img: "caipira" },
      { n: "Palmito com Mussarela", d: "Palmito, mussarela, orégano, azeitonas e molho artesanal", p: 85, img: "palmito-com-mussarela" },
      { n: "Portuguesa", d: "Presunto, mussarela, ovos, ervilha, cebola e molho artesanal", p: 85, star: true, img: "portuguesa" },
      { n: "4 Queijos", d: "Mussarela, gorgonzola, provolone, parmesão e molho artesanal", p: 87, star: true, img: "4-queijos" },
      { n: "Calabresa Gratinada", d: "Calabresa, Catupiry® Original, bacon, parmesão e molho artesanal", p: 87, img: "calabresa-gratinada" },
      { n: "Milho com Bacon", d: "Milho, bacon, mussarela, orégano, azeitonas e molho artesanal", p: 87, img: "milho-com-bacon" },
      { n: "Palmito com Catupiry", d: "Palmito, Catupiry®, orégano, azeitonas e molho artesanal", p: 87, img: "palmito-com-catupiry" },
      { n: "Dom Pepe", d: "Mussarela, salame, manjericão, orégano, azeitonas e molho artesanal", p: 91, img: "dom-pepe" },
      { n: "Mix de Cogumelos", d: "Mussarela, champignon, shimeji, shitake, porto belo e parmesão", p: 91, img: "mix-de-cogumelos" },
      { n: "Brócolis com Gorgonzola", d: "Mussarela, brócolis, palmito, gorgonzola e molho artesanal", p: 94, img: "brocolis-com-gorgonzola" },
      { n: "5 Queijos", d: "Mussarela, Catupiry®, provolone, gorgonzola, parmesão e molho artesanal", p: 98, img: "5-queijos" },
      { n: "Francesa", d: "Presunto, mussarela, cream cheese, palmito, bacon e champignon", p: 98, img: "francesa" },
      { n: "Peito de Peru", d: "Peito de peru, palmito, cream cheese Philadelphia® e molho artesanal", p: 98, img: "peito-de-peru" },
      { n: "Pepperoni", d: "Mussarela, pepperoni, orégano, azeitonas e molho artesanal", p: 98, star: true, img: "pepperoni" },
      { n: "Siciliana", d: "Mussarela, champignon, parmesão, bacon e molho artesanal", p: 98, img: "siciliana" },
      { n: "Shimeji", d: "Mussarela, shimeji, cream cheese, orégano e molho artesanal", p: 99, img: "shimeji" },
      { n: "Atum", d: "Atum, cebola, orégano, azeitonas e molho de tomate artesanal", p: 106, img: "atum" },
      { n: "Atum com Catupiry", d: "Atum, Catupiry® Original, cebola, orégano e molho artesanal", p: 109, img: "atum-com-catupiry" },
      { n: "Atum com Mussarela", d: "Atum, mussarela, cebola, orégano e molho artesanal", p: 109, img: "atum-com-mussarela" },
      { n: "Atum Oriental", d: "Atum, cream cheese Philadelphia®, molho tarê, cebolinha e azeitonas pretas", p: 112, img: "atum-oriental" },
    ],
  },

  doces: {
    note: "Preços da pizza grande (8 fatias, até 2 sabores). Broto (4 fatias) a partir de R$ 46.",
    items: [
      { n: "Romeu e Julieta", d: "Mussarela e goiabada", p: 69, star: true, img: "romeu-e-julieta" },
      { n: "Nutella", d: "Nutella® Original", p: 73, star: true, img: "nutella" },
      { n: "Banana Nevada", d: "Creme de leite, banana, canela e chocolate branco gratinado", p: 79, img: "banana-nevada" },
      { n: "Chocolate ao Leite", d: "Chocolate ao leite", p: 79, img: "chocolate-ao-leite" },
      { n: "Churros", d: "Doce de leite, paçoca, amendoim e canela", p: 79, img: "churros" },
      { n: "Brigadeiro", d: "Chocolate ao leite e chocolate granulado", p: 81, img: "brigadeiro" },
      { n: "Chocolate Branco", d: "Chocolate branco", p: 81, img: "chocolate-branco" },
      { n: "Nutella com Morango", d: "Nutella® Original com morango", p: 81, img: "nutella-com-morango" },
      { n: "Nutella com Banana", d: "Nutella® Original com banana", p: 81, img: "nutella-com-banana" },
      { n: "Nutella Crocante", d: "Nutella® Original e amendoim", p: 81, img: "nutella-crocante" },
      { n: "Ovomaltine", d: "Ovomaltine® cremoso", p: 81, img: "ovomaltine" },
      { n: "Ovomaltine com Morango", d: "Ovomaltine® cremoso com morango", p: 87, img: "ovomaltine-com-morango" },
      { n: "Diego e Débora", d: "Nutella® Original, mussarela, banana e canela", p: 92, img: "diego-e-debora" },
      { n: "Chocolate Branco com M&M's", d: "Chocolate branco e M&M's® Original", p: 94, img: "chocolate-branco-com-mms" },
      { n: "Nutella com M&M's", d: "Nutella® Original com M&M's® Original", p: 94, img: "nutella-com-mms" },
      { n: "Sensação de Uva", d: "Nutella® Original, uvas verdes e chocolate branco", p: 94, img: "sensacao-de-uva" },
      { n: "Prestígio", d: "Chocolate ao leite, coco ralado e pedaços de bombom Prestígio®", p: 97, img: "prestigio" },
      { n: "Kinder Bueno ao Leite", d: "Nutella® Original e Kinder Bueno® de chocolate ao leite", p: 119, star: true, img: "kinder-bueno-ao-leite" },
      { n: "Kinder Bueno Branco", d: "Creme de avelã Bueno® e Kinder Bueno® de chocolate branco", p: 119, img: "kinder-bueno-branco" },
    ],
  },

  bordas: {
    note: "Bordas recheadas para deixar sua pizza ainda mais especial.",
    items: [
      { n: "Borda com Catupiry®", p: 22 },
      { n: "Borda com Cream Cheese", p: 22 },
      { n: "Borda com Mussarela", p: 22 },
      { n: "Borda com Gorgonzola e Catupiry®", p: 25 },
      { n: "Borda Pão de Alho", p: 25 },
      { n: "Borda com Ovomaltine®", p: 22 },
      { n: "Borda com Chocolate", p: 16 },
      { n: "Borda com Chocolate Branco", p: 16 },
      { n: "Borda com Doce de Leite", p: 16 },
      { n: "Borda com Goiabada", p: 15 },
    ],
  },

  bebidas: {
    note: "Refrigerantes, sucos e água para acompanhar sua pizza.",
    items: [
      { n: "Coca-Cola Original 2L", p: 20, img: "coca-cola-2l" },
      { n: "Coca-Cola Zero 2L", p: 20, img: "coca-cola-zero-2l" },
      { n: "Guaraná Antarctica Original 2L", p: 18, img: "guarana-2l" },
      { n: "Guaraná Antarctica Zero 2L", p: 18, img: "guarana-zero-2l" },
      { n: "Coca-Cola Original 600ml", p: 10, img: "coca-cola-600ml" },
      { n: "Coca-Cola Zero 600ml", p: 10, img: "coca-cola-zero-600ml" },
      { n: "Guaraná Antarctica Original 600ml", p: 10, img: "guarana-600ml" },
      { n: "Guaraná Antarctica Zero 600ml", p: 10, img: "guarana-zero-600ml" },
      { n: "Coca-Cola 350ml", p: 8, img: "coca-cola-350ml" },
      { n: "Coca-Cola Zero 350ml", p: 8, img: "coca-cola-zero-350ml" },
      { n: "Guaraná 350ml", p: 8, img: "guarana-350ml" },
      { n: "Guaraná Zero 350ml", p: 8, img: "guarana-zero-350ml" },
      { n: "Fanta Laranja 350ml", p: 8, img: "fanta-laranja-350ml" },
      { n: "Fanta Maracujá 350ml", p: 8, img: "fanta-maracuja-350ml" },
      { n: "Fanta Uva 350ml", p: 8, img: "fanta-uva-350ml" },
      { n: "Sprite 350ml", p: 8, img: "sprite-350ml" },
      { n: "Tônica 350ml", p: 8, img: "tonica-350ml" },
      { n: "Schweppes Citrus 350ml", p: 8, img: "schweppes-citrus-350ml" },
      { n: "Suco Del Valle Manga 290ml", p: 8, img: "suco-manga" },
      { n: "Suco Del Valle Uva 290ml", p: 8, img: "suco-uva" },
      { n: "Suco Del Valle Maracujá 290ml", p: 8, img: "suco-maracuja" },
      { n: "Suco Del Valle Pêssego 290ml", p: 8, img: "suco-pessego" },
      { n: "Suco Del Valle Goiaba 290ml", p: 8, img: "suco-goiaba" },
      { n: "Água Mineral 510ml (sem gás)", p: 4, img: "agua-sem-gas" },
      { n: "Água Mineral 510ml (com gás)", p: 5, img: "agua-com-gas" },
    ],
  },

  alcoolicas: {
    note: "Cervejas geladas e uma carta de vinhos com rótulos do Brasil, Chile, Argentina, Portugal, Itália e França.",
    items: [
      { group: "Cervejas" },
      { n: "Corona Long Neck 330ml", p: 14, img: "corona" },
      { n: "Budweiser Long Neck 330ml", p: 12, img: "budweiser" },
      { n: "Heineken Long Neck 330ml", p: 12, img: "heineken" },
      { n: "Heineken Zero Long Neck 330ml", p: 12, img: "heineken-zero" },
      { group: "Vinhos" },
      { n: "Nono Biasini", d: "Tinto semi seco · Brasil · 750ml", p: 34, img: "nono-biasini" },
      { n: "Vuelo Rosé", d: "Rosé meio seco · Brasil · 750ml", p: 45, img: "vuelo-rose" },
      { n: "Casas Patronales Cabernet Sauvignon", d: "Tinto seco · Chile · 750ml", p: 55, img: "casas-patronales-cabernet" },
      { n: "Casas Patronales Carménère", d: "Tinto seco · Chile · 750ml", p: 55, img: "casas-patronales-carmenere" },
      { n: "Primo Fior", d: "Tinto suave · Brasil · 750ml", p: 59, img: "primo-fior" },
      { n: "Punta Negra Red Malbec", d: "Tinto seco · Argentina · Malbec · 13,5%", p: 98, img: "punta-negra-red" },
      { n: "Portada Winemaker's Selection", d: "Tinto meio seco · Portugal · uvas variadas · 12,5%", p: 118, img: "portada-winemakers" },
      { n: "Portada Sweet Red", d: "Tinto meio seco · Portugal · Alicante Bouschet, Castelão, Shiraz", p: 119, img: "portada-sweet-red" },
      { n: "Cave de Ladac Grand Bordeaux", d: "Tinto seco · França · corte bordalês · 13%", p: 119, img: "cave-de-ladac" },
      { n: "Portada Winemaker's Branco", d: "Branco · Portugal · Alvarinho, Arinto, Chardonnay, Moscatel", p: 129, img: "portada-winemakers-branco" },
      { n: "Portada Sweet White", d: "Branco suave · Portugal · Arinto e Moscatel", p: 129, img: "portada-sweet-white" },
      { n: "Portada Rosé", d: "Rosé · Portugal · uvas variadas", p: 129, img: "portada-rose" },
      { n: "Expedicion Grand Reserve Carménère", d: "Tinto seco · Carménère · 13,5%", p: 130, img: "expedicion-carmenere" },
      { n: "Infinitum Primitivo Puglia", d: "Tinto meio seco · Itália · Primitivo · 13%", p: 139, img: "infinitum-primitivo" },
      { n: "Punta Negra Reserva Malbec", d: "Tinto seco · Argentina · Malbec · 13,5%", p: 148, img: "punta-negra-reserva" },
      { n: "Grand'Arte Alicante Bouschet", d: "Tinto · Portugal · Alicante Bouschet · 13%", p: 149, img: "grandarte-alicante" },
    ],
  },
};

/* ---------- mais pedidas (fotos reais da casa) ---------- */

const FEATURED = [
  {
    n: "Margherita",
    d: "Mussarela, rodelas de tomate, manjericão fresco e molho artesanal. A rainha das clássicas.",
    p: 74,
    img: "img/margherita.jpg",
  },
  {
    n: "Pepperoni",
    d: "Fatias generosas de pepperoni sobre mussarela derretida. Intensa e irresistível.",
    p: 98,
    img: "img/pepperoni.jpg",
  },
  {
    n: "Frango com Catupiry",
    d: "Frango desfiado com Catupiry® Original de verdade. O clássico brasileiro bem feito.",
    p: 81,
    img: "img/frango-com-catupiry.jpg",
  },
  {
    n: "4 Queijos",
    d: "Mussarela, gorgonzola, provolone e parmesão em perfeita harmonia.",
    p: 87,
    img: "img/4-queijos.jpg",
  },
  {
    n: "Portuguesa",
    d: "Presunto, ovos, ervilha e cebola — a receita completa, sem economizar em nada.",
    p: 85,
    img: "img/portuguesa.jpg",
  },
  {
    n: "Kinder Bueno ao Leite",
    d: "Nutella® Original coberta com Kinder Bueno®. A sobremesa que virou lenda na casa.",
    p: 119,
    img: "img/kinder-bueno-ao-leite.jpg",
  },
];

/* ============================================================
   RENDERIZAÇÃO
   ============================================================ */

const fmt = (v) => `R$ ${v}`;

function renderFeatured() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;
  grid.innerHTML = FEATURED.map(
    (f, i) => `
    <article class="featured-card reveal" style="--d:${i * 0.06}s">
      <div class="featured-media">
        <img src="${f.img}" alt="Pizza ${f.n} da Capannone" loading="lazy" />
        <span class="featured-tag">Mais pedida</span>
      </div>
      <div class="featured-body">
        <h3>${f.n}</h3>
        <p>${f.d}</p>
        <div class="featured-foot">
          <span class="featured-price">${fmt(f.p)}</span>
          <a class="btn btn-whats" href="${orderLink(f.n)}" target="_blank" rel="noopener">Pedir</a>
        </div>
      </div>
    </article>`
  ).join("");
  observeReveals(grid);
}

function renderMenu(cat) {
  const list = document.getElementById("menuList");
  const note = document.getElementById("menuNote");
  const data = MENU[cat];
  if (!list || !data) return;

  note.textContent = data.note || "";
  let idx = 0;
  list.innerHTML = data.items
    .map((it) => {
      if (it.group) return `<h4 class="menu-group">${it.group}</h4>`;
      const delay = Math.min(idx++ * 0.03, 0.5);
      const thumb = it.img
        ? `<img class="mi-thumb" src="img/${it.img}.jpg" alt="${it.n}" loading="lazy" />`
        : "";
      return `
      <div class="menu-item${it.img ? "" : " no-thumb"}" style="animation-delay:${delay}s">
        ${thumb}
        <div class="mi-main">
          <span class="mi-name">${it.n}${it.star ? '<span class="mi-star">★ Favorita</span>' : ""}</span>
          ${it.d ? `<span class="mi-desc">${it.d}</span>` : ""}
        </div>
        <div class="mi-side">
          <span class="mi-price">${fmt(it.p)}</span>
          <a class="mi-order" href="${orderLink(it.n)}" target="_blank" rel="noopener">Pedir</a>
        </div>
      </div>`;
    })
    .join("");
}

/* ============================================================
   INTERAÇÕES
   ============================================================ */

/* tabs do cardápio */
document.getElementById("menuTabs")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach((t) => {
    t.classList.toggle("active", t === btn);
    t.setAttribute("aria-selected", t === btn ? "true" : "false");
  });
  renderMenu(btn.dataset.cat);
});

/* navbar com fundo ao rolar */
const navbar = document.getElementById("navbar");
const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* menu mobile */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  document.body.style.overflow = open ? "hidden" : "";
});
navLinks?.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    document.body.style.overflow = "";
  }
});

/* animações de entrada */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

function observeReveals(root = document) {
  root.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}

/* rótulo do botão flutuante aparece após rolar o hero */
const fab = document.getElementById("fab");
window.addEventListener(
  "scroll",
  () => fab?.classList.toggle("show-label", window.scrollY > window.innerHeight * 0.6),
  { passive: true }
);

/* ano do rodapé */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* init */
renderFeatured();
renderMenu("salgadas");
observeReveals();
