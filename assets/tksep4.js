(function () {
if (window.__pbTkSep4) return;
window.__pbTkSep4 = 1;
var GUILD_KEY = "promobot_guild";
function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
function T(a, b) { return AR() ? a : b; }
function hash() { return String(location.hash || ""); }
function onAdmin() { var h = hash(); return h.indexOf("#/admin") === 0 && h.indexOf("#/admin/tickets") !== 0; }
function serverId() { var m = hash().match(/^#\/server\/(\d{5,25})/); return m ? m[1] : ""; }
function onTickets() { return hash().indexOf("#/tickets") === 0; }
function cleanAdmin() {
var nav = document.getElementById("navTicketsAdmin");
if (nav) {
try { nav.classList.add("hidden"); } catch (e) {}
nav.style.display = "none";
if (nav.getAttribute("href") !== "#") nav.setAttribute("href", "#");
}
if (!onAdmin()) return;
var links = document.querySelectorAll('#view .tk-actions a[href="#/admin/tickets"]');
for (var i = 0; i < links.length; i++) {
try { links[i].remove(); } catch (e) { if (links[i].parentNode) links[i].parentNode.removeChild(links[i]); }
}
}
function addServerLink() {
var gid = serverId();
if (!gid) return;
var view = document.getElementById("view");
if (!view) return;
if (!view.querySelector(".tag.admin")) return;
if (document.getElementById("pbTkMgr")) return;
var box = document.createElement("div");
box.id = "pbTkMgr";
box.style.cssText = "margin:12px 0 0";
var a = document.createElement("a");
a.id = "pbTkMgrA";
a.className = "btn btn-ghost sm";
a.setAttribute("href", "#/tickets");
a.style.textDecoration = "none";
a.textContent = T("إدارة تذاكر هذا السيرفر", "Manage this server's tickets");
a.addEventListener("click", function () {
try { localStorage.setItem(GUILD_KEY, gid); } catch (e) {}
setTimeout(function () { try { location.reload(); } catch (e) {} }, 30);
});
box.appendChild(a);
var head = view.querySelector(".head");
if (head && head.parentElement) head.parentElement.insertBefore(box, head.nextSibling);
else view.insertBefore(box, view.firstChild);
}
function tabsBar(active) {
var mk = function (id, label, on) {
return '<button class="btn ' + (on ? "btn-primary" : "btn-ghost") + ' sm" data-pbtk="' + id + '">' + label + "</button>";
};
return '<div id="pbTkTabs" style="display:flex;gap:8px;margin:0 0 12px">' +
mk("mine", T("تذاكري", "My tickets"), active === "mine") +
mk("setup", T("إعداد التذاكر", "Ticket setup"), active === "setup") +
"</div>";
}
function renderMine() {
var v = document.getElementById("view");
if (!v) return;
v.innerHTML = tabsBar("mine") + '<div class="list"><div class="skel" style="height:220px"></div></div>';
try { if (typeof render === "function") { render(); return; } } catch (e) {}
}
function setupView() {
var v = document.getElementById("view");
if (!v) return;
v.innerHTML = tabsBar("setup") + '<div class="list"><div class="skel" style="height:220px"></div></div>';
var paint = function () {
try {
v.innerHTML = tabsBar("setup") + (typeof viewAdminTickets === "function" ? viewAdminTickets() : '<div class="card empty">—</div>');
if (typeof bindAdminTickets === "function") bindAdminTickets();
} catch (e) {}
};
var chain = [];
try { if (typeof loadAdminTickets === "function") chain.push(Promise.resolve(loadAdminTickets())); } catch (e) {}
try { if (typeof loadAdminTicketConfig === "function") chain.push(Promise.resolve(loadAdminTicketConfig())); } catch (e) {}
Promise.all(chain).then(paint).catch(paint);
}
function addTabs() {
if (!onTickets()) return;
var v = document.getElementById("view");
if (!v) return;
if (document.getElementById("pbTkTabs")) return;
if (!v.firstChild) return;
v.insertAdjacentHTML("afterbegin", tabsBar("mine"));
}
document.addEventListener("click", function (e) {
var b = e.target && e.target.closest ? e.target.closest("[data-pbtk]") : null;
if (!b) return;
var which = b.getAttribute("data-pbtk");
if (which === "setup") { e.preventDefault(); setupView(); }
else { e.preventDefault(); location.hash = "#/tickets"; try { location.reload(); } catch (err) {} }
});
function fixOld() { var a = document.getElementById("pbTkMgrA"); if (a && a.getAttribute("href") !== "#/tickets") a.setAttribute("href", "#/tickets"); }
function run() { try { fixOld(); } catch (e) {} try { cleanAdmin(); } catch (e) {} try { addServerLink(); } catch (e) {} try { addTabs(); } catch (e) {} }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
else run();
window.addEventListener("hashchange", function () { setTimeout(run, 60); });
try {
var vw = document.getElementById("view") || document.body;
new MutationObserver(function () { run(); }).observe(vw, { childList: true, subtree: true });
} catch (e) {}
setInterval(run, 700);
})();
