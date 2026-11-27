/*
 * Навігатор репо. Підключення на кожній HTML-сторінці:
 *   <body data-root="../">            ← шлях від сторінки до кореня репо ("./" для кореня)
 *   <link rel="stylesheet" href="{root}_nav/nav.css">
 *   <script src="{root}_nav/tree.js"></script>
 *   <script src="{root}_nav/nav.js"></script>   ← в кінці <body>
 * Працює і з диска (file://), і на GitHub Pages.
 */
(function () {
  var tree = window.NAV_TREE || [];
  var body = document.body;
  var root = body.getAttribute("data-root") || "./";
  if (root && root.slice(-1) !== "/") root += "/";
  var rootUrl = new URL(root, location.href);

  function norm(url) {
    var p = decodeURIComponent(url.pathname);
    if (p.slice(-1) === "/") p += "index.html";
    return url.protocol + "//" + url.host + p;
  }
  var here = norm(new URL(location.href));

  function renderPages(pages, depth) {
    var ul = document.createElement("ul");
    ul.className = "repo-nav__list";
    pages.forEach(function (page) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      var target = new URL(page.href, rootUrl);
      a.href = target.href;
      a.textContent = page.title;
      a.className = "repo-nav__link";
      a.style.setProperty("--depth", depth);
      if (norm(target) === here) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      li.appendChild(a);
      if (page.children && page.children.length) {
        li.appendChild(renderPages(page.children, depth + 1));
      }
      ul.appendChild(li);
    });
    return ul;
  }

  var nav = document.createElement("nav");
  nav.className = "repo-nav";
  nav.setAttribute("aria-label", "Навігатор репо");

  var home = document.createElement("a");
  home.className = "repo-nav__title";
  home.href = new URL("index.html", rootUrl).href;
  home.textContent = "Показ · репо";
  nav.appendChild(home);

  tree.forEach(function (group) {
    var section = document.createElement("section");
    section.className = "repo-nav__branch";
    var h = document.createElement("h2");
    h.className = "repo-nav__branch-title";
    h.textContent = group.branch;
    section.appendChild(h);
    section.appendChild(renderPages(group.pages || [], 0));
    nav.appendChild(section);
  });

  body.insertBefore(nav, body.firstChild);
  body.classList.add("has-repo-nav");
})();
