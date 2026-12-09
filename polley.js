// Use the native details/summary control, while ensuring only one menu is open.
for (const menu of document.querySelectorAll(".services-nav")) {
 const summary = menu.querySelector("summary");
 menu.addEventListener("toggle", () => {
  if (menu.open) for (const other of document.querySelectorAll(".services-nav")) if (other !== menu) other.open = false;
 });
 document.addEventListener("click", event => { if (menu.open && !menu.contains(event.target)) menu.open = false; });
 menu.addEventListener("keydown", event => { if (event.key === "Escape" && menu.open) { menu.open = false; summary.focus(); event.preventDefault(); } });
 for (const link of menu.querySelectorAll("a")) link.addEventListener("click", () => {
  menu.open = false;
  if (link.hash && link.origin === location.origin && link.pathname === location.pathname) requestAnimationFrame(() => {
   const target = document.getElementById(link.hash.slice(1)); if (target) { target.tabIndex = -1; target.focus({ preventScroll:true }); }
  });
 });
}
