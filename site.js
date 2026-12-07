{
  // intestazione: bordo quando si scorre
  const top = document.querySelector(".top");
  const onScroll = () => top && top.classList.toggle("on", scrollY > 8);
  addEventListener("scroll", onScroll, {passive: true});
  onScroll();

  // menu a schermo intero
  const menu = document.getElementById("menu");
  const openBtn = document.getElementById("open-menu");
  const closeBtn = document.getElementById("close-menu");
  const setMenu = open => {
    if (!menu) return;
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("lock", open);
    if (open) closeBtn.focus(); else openBtn.focus({preventScroll: true});
  };
  if (menu) {
    openBtn.addEventListener("click", () => setMenu(true));
    closeBtn.addEventListener("click", () => setMenu(false));
    menu.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => {
      menu.classList.remove("open");
      menu.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("lock");
    }));
    addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) setMenu(false); });
  }

  const EN = document.documentElement.lang === "en";
  const LOC = EN ? "en-GB" : "it-IT";

  // grafico logaritmico (pagina lavori)
  const ax = document.getElementById("axis");
  if (ax) {
    const lo = 0.4, hi = 1000;
    const pos = v => Math.log10(v / lo) / Math.log10(hi / lo) * 100;
    const it = n => n.toLocaleString(LOC, {maximumFractionDigits: 1});
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pts = [
      {v: 0.8, l: "Librino", c: "first"},
      {v: 35.1, l: "Aci Castello", c: "md"},
      {v: 584, l: EN ? "Historic centre" : "Centro storico", c: "hot last"}
    ];
    const ticks = [1, 10, 100, 1000];
    ax.innerHTML = '<div class="base"></div>' +
      ticks.map((t, i) => '<i class="tk" style="left:' + pos(t).toFixed(2) + '%"></i><span class="tl num' + (i === 1 || i === 2 ? " mid" : "") + '" style="left:' + pos(t).toFixed(2) + '%">' + it(t) + "</span>").join("") +
      pts.map(p => '<div class="pt ' + p.c + '" data-x="' + pos(p.v).toFixed(2) + '" style="left:' + (reduce ? pos(p.v).toFixed(2) : "0") + '%"><i></i><div class="lb"><b class="num">' + it(p.v) + "</b><small>" + p.l + "</small></div></div>").join("");
    if (!reduce) requestAnimationFrame(() => requestAnimationFrame(() => {
      for (const el of ax.querySelectorAll(".pt")) el.style.left = el.dataset.x + "%";
    }));
  }

  // griglie da 100 quadratini
  const units = document.getElementById("units");
  if (units) {
    const grid = n => '<div class="g" aria-hidden="true">' + Array.from({length: 100}, (_, i) => "<i" + (i < n ? ' class="f"' : "") + "></i>").join("") + "</div>";
    units.innerHTML =
      '<div class="u">' + grid(94) + '<b class="num">94%</b><span>' + (EN ? "of the city's accommodation listings are in three neighbourhoods: historic centre, Borgo-Sanzio, Ognina-Picanello" : "degli annunci di alloggi della città è in tre quartieri: centro storico, Borgo-Sanzio, Ognina-Picanello") + '</span></div>' +
      '<div class="u">' + grid(85) + '<b class="num">85%</b><span>' + (EN ? "of the city's bars and restaurants are in the same three neighbourhoods" : "di bar e ristoranti della città è negli stessi tre quartieri") + '</span></div>';
  }
}
