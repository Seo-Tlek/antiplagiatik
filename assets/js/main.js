(function () {
var root = document.documentElement;
root.classList.add("js");
var btn = document.querySelector("[data-theme-toggle]");
function apply(theme) {
root.setAttribute("data-theme", theme);
if (!btn) return;
var dark = theme === "dark";
btn.setAttribute("aria-pressed", dark ? "true" : "false");
btn.textContent = dark ? "Светлая" : "Тёмная";
}
apply(root.getAttribute("data-theme") || "light");
if (btn) {
btn.addEventListener("click", function () {
var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
try { localStorage.setItem("theme", next); } catch (e) {}
apply(next);
});
}
var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var nodes = document.querySelectorAll(".reveal");
if (reduce || !("IntersectionObserver" in window)) {
nodes.forEach(function (el) { el.classList.add("is-in"); });
} else {
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (en) {
if (!en.isIntersecting) return;
en.target.classList.add("is-in");
io.unobserve(en.target);
});
}, { threshold: 0, rootMargin: "0px 0px 80px 0px" });
nodes.forEach(function (el) { io.observe(el); });
}
document.querySelectorAll("[data-tabs]").forEach(function (wrap) {
var tabs = wrap.querySelectorAll('[role="tab"]');
var panels = wrap.querySelectorAll('[role="tabpanel"]');
if (!tabs.length) return;
wrap.classList.add("is-ready");
function activate(i) {
tabs.forEach(function (t, n) {
var on = n === i;
t.setAttribute("aria-selected", on ? "true" : "false");
t.tabIndex = on ? 0 : -1;
if (panels[n]) panels[n].hidden = !on;
});
}
activate(0);
tabs.forEach(function (t, i) {
t.addEventListener("click", function () { activate(i); });
t.addEventListener("keydown", function (e) {
var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
if (!dir) return;
e.preventDefault();
var n = (i + dir + tabs.length) % tabs.length;
activate(n);
tabs[n].focus();
});
});
});
var area = document.querySelector("[data-counter]");
if (area) {
var outs = {
chars: document.querySelector('[data-count="chars"]'),
ns: document.querySelector('[data-count="ns"]'),
words: document.querySelector('[data-count="words"]'),
paras: document.querySelector('[data-count="paras"]')
};
var count = function () {
var v = area.value || "";
var words = v.trim() ? v.trim().split(/\s+/).length : 0;
var paras = v.trim() ? v.trim().split(/\n\s*\n/).filter(Boolean).length : 0;
if (outs.chars) outs.chars.textContent = String(v.length);
if (outs.ns) outs.ns.textContent = String(v.replace(/\s/g, "").length);
if (outs.words) outs.words.textContent = String(words);
if (outs.paras) outs.paras.textContent = String(paras);
};
area.addEventListener("input", count);
count();
}
var search = document.querySelector("[data-faq-search]");
if (search) {
var applySearch = function () {
var q = search.value.trim().toLowerCase();
document.querySelectorAll("[data-faq-item]").forEach(function (d) {
d.hidden = !!q && d.textContent.toLowerCase().indexOf(q) === -1;
});
document.querySelectorAll("[data-group]").forEach(function (g) {
if (!g.querySelector("[data-faq-item]")) return;
var visible = false;
g.querySelectorAll("[data-faq-item]").forEach(function (d) { if (!d.hidden) visible = true; });
g.hidden = !visible;
});
};
search.addEventListener("input", applySearch);
}
document.querySelectorAll("[data-filter]").forEach(function (bar) {
var cards = document.querySelectorAll("[data-card-cat]");
function setCat(cat) {
bar.querySelectorAll("[data-cat]").forEach(function (x) {
x.setAttribute("aria-pressed", x.getAttribute("data-cat") === cat ? "true" : "false");
});
cards.forEach(function (card) {
card.hidden = cat !== "all" && card.getAttribute("data-card-cat") !== cat;
});
document.querySelectorAll("[data-group]").forEach(function (g) {
var any = false;
g.querySelectorAll("[data-card-cat]").forEach(function (c) { if (!c.hidden) any = true; });
if (g.querySelector("[data-card-cat]")) g.hidden = !any;
});
}
bar.addEventListener("click", function (e) {
var b = e.target.closest("[data-cat]");
if (!b) return;
setCat(b.getAttribute("data-cat"));
});
var hash = (location.hash || "").replace("#cat-", "");
if (hash && bar.querySelector('[data-cat="' + hash + '"]')) setCat(hash);
});
var sub = document.querySelector("[data-subscribe]");
if (sub) {
sub.addEventListener("submit", function (e) {
e.preventDefault();
var note = sub.querySelector("[data-sub-note]");
var email = sub.querySelector('input[type="email"]');
if (!email || !email.value.trim()) {
if (note) note.textContent = "Нужна почта, иначе некуда записать.";
return;
}
try { localStorage.setItem("ap-sub", email.value.trim()); } catch (err) {}
if (note) note.textContent = "Записали почту только в этом браузере. Рассылки с сервера нет.";
email.value = "";
});
}
var toc = document.querySelector(".toc-box");
if (toc && window.innerWidth < 960) toc.removeAttribute("open");
var tocNav = document.querySelector("[data-toc]");
if (tocNav && "IntersectionObserver" in window) {
var map = [];
tocNav.querySelectorAll('a[href^="#"]').forEach(function (a) {
var el = document.getElementById(a.getAttribute("href").slice(1));
if (el) map.push({ a: a, el: el });
});
if (map.length) {
var cur = new IntersectionObserver(function (entries) {
entries.forEach(function (en) {
if (!en.isIntersecting) return;
map.forEach(function (item) {
item.a.classList.toggle("is-active", item.el === en.target);
});
});
}, { rootMargin: "-20% 0px -65% 0px" });
map.forEach(function (item) { cur.observe(item.el); });
}
}
if (!reduce && window.matchMedia("(pointer: fine)").matches) {
var stickers = document.querySelectorAll("[data-parallax]");
window.addEventListener("mousemove", function (e) {
var x = e.clientX / window.innerWidth - 0.5;
var y = e.clientY / window.innerHeight - 0.5;
stickers.forEach(function (el) {
var d = Number(el.getAttribute("data-parallax")) || 10;
var rot = el.getAttribute("data-rot") || "-4deg";
el.style.transform = "translate(" + (x * d).toFixed(1) + "px," + (y * d).toFixed(1) + "px) rotate(" + rot + ")";
});
}, { passive: true });
}
})();