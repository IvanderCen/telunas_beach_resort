/*
   filter.js — Helper filter pill (dipakai bersama oleh
   bungalows.js dan activities.js)
*/
function bindFilter(box, apply) {
  box.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    box
      .querySelectorAll(".pill")
      .forEach((p) => p.classList.toggle("on", p === b));
    apply(b.dataset.filter);
  });
}
