// Дерево сторінок репо — єдине джерело для навігатора.
// Нова HTML-сторінка стає вузлом тут у тому самому кроці, коли її створено.
//
// Правило дерева: верхній рівень — лише назви сторінок (без розділів-заголовків).
// Розділи сторінки — її children: кожен <h2 id> стає дочірнім вузлом,
// <h3 id> — вкладеним під свій <h2>. Назви — ті самі, що в заголовках.
// Вузол з children можна згортати; поточна сторінка розгорнута.
//
// Вузол: { title: "Назва", href: "шлях/від/кореня.html#якір", children: [...] }
// Вузол без href — гілка без своєї сторінки (лише «Екрани» і розділи груп у ній).
// href — завжди від кореня репо, без "/" на початку.
// icon — ОБОВ'ЯЗКОВИЙ для кожного вузла верхнього рівня: ім'я іконки з ICONS у nav.js (Lucide).
// Нова сторінка верхнього рівня → додай icon тут і, якщо іконки ще нема, її SVG-розмітку в ICONS (nav.js).

window.NAV_TREE = [
  { title: "Старт", icon: "house", href: "index.html" },
  { title: "Ресерч", icon: "search", href: "research/research.html", children: [
    { title: "Звідки дані", href: "research/research.html#sources" },
    { title: "Конкуренти", href: "research/research.html#competitors" },
    { title: "Бенчмарк", href: "research/research.html#benchmark" },
    { title: "Патерни", href: "research/research.html#patterns" },
    { title: "Висновки", href: "research/research.html#conclusions" },
    { title: "Джерела", href: "research/research.html#refs" },
  ] },
];
