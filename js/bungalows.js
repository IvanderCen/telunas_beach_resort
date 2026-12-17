/*
   bungalows.js — Filter kapasitas kamar & tombol pesan kamar
*/
bindFilter($("#roomFilters"), (filter) => {
  $$("#roomRows .row").forEach((row) => {
    row.hidden = !(filter === "all" || row.dataset.max === filter);
  });
});

$("#roomRows").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-book]");
  if (!btn) return;
  location.href = `booking.html?room=${btn.dataset.book}`;
});
