# Показ

Особистий кабінет побутового споживача електроенергії: внести показ лічильника,
знати суму, сплатити, зрозуміти споживання й дізнатися про відключення —
за хвилину на місяць.

- **Для кого:** власники й орендарі квартир і будинків, 25–65, часто з кількома
  об'єктами (батьки, дача).
- **MVP:** показ (вручну + фото) → сума → оплата; кілька об'єктів; історія й
  «чому стільки»; планові відключення.
- **Платформа:** desktop-first веб, далі адаптив.
- **Стек:** ванільні HTML + CSS (+ мінімум JS), фейкові дані в `localStorage`.
- **Характер:** тиха ясність — світло, спокійно, великі цифри, на «ви».

Репо: https://github.com/denysosadchyi/pokaz-05 · Сайт: https://denysosadchyi.github.io/pokaz-05/

## Індекс артефактів
- [index.html](index.html) — стартова сторінка з описом продукту
- [CLAUDE.md](CLAUDE.md) — повний бриф і правила роботи в репо
- [research/research.md](research/research.md) — зведення досліджень 03–06: конкуренти, бенчмарк, патерн, гіпотези
- [research/research.html](research/research.html) — те саме зведення як сторінка зі скрінами · [на сайті](https://denysosadchyi.github.io/pokaz-05/research/research.html)
- [research/](research/) — дослідження; [research/screens/](research/screens/) — скриншоти референсів
- [research/notes/03-competitors.md](research/notes/03-competitors.md) — конкуренти: хард, софт, аспіраційні
- [research/notes/04-matrix.md](research/notes/04-matrix.md) — матриця 5 конкурентів, патерни, питання до PM (скріни `research/screens/04-*`)
- [research/notes/05-benchmark.md](research/notes/05-benchmark.md) — бенчмарк виміру «як задача завершується»: критерії, 4 продукти, механізми для MVP (скріни `research/screens/05-*`)
- [research/notes/06-patterns.md](research/notes/06-patterns.md) — 5 UX-патернів ключової задачі і вибір під наш контекст
- [_nav/tree.js](_nav/tree.js) — дерево сторінок навігатора (`nav.js`, `nav.css` поруч)
