/*
   activities.js — Filter kategori aktivitas
   - "Semua"    : tampilkan grid kartu + banner Pottery Studio
   - Kategori   : sembunyikan grid & tampilkan banner kategori tsb
*/
function filterActivities(filter) {
  const showAll = filter === "all";
  $("#actGrid").hidden = !showAll;
  $$("#actFeatures .feature").forEach((el) => {
    el.hidden = showAll
      ? !("default" in el.dataset)
      : el.dataset.cat !== filter;
  });
}

bindFilter($("#actFilters"), filterActivities);
filterActivities("all");
