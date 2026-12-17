/*
   booking.js — Pilihan kamar, stepper malam/tamu,
   kalkulasi pajak & service, validasi form, dan submit
*/
const state = { room: 0, nights: 2, guests: 2 };
const pills = $$("#roomPills .pill");

$("#bDate").min = TODAY;

// Baca parameter dari URL (jika datang dari Home atau Bungalows)
const params = new URLSearchParams(location.search);
const qRoom = params.get("room");
if (qRoom !== null && /^\d+$/.test(qRoom)) {
  const idx = Number(qRoom);
  if (idx >= 0 && idx < pills.length) state.room = idx;
}
if (params.get("checkin")) $("#bDate").value = params.get("checkin");
const qNights = Number(params.get("nights"));
if (qNights > 0) state.nights = qNights;
const qGuests = Number(params.get("guests"));
if (qGuests > 0) state.guests = qGuests;

function drawBooking() {
  const p = pills[state.room];
  const max = +p.dataset.max;
  const usdRate = +p.dataset.usd;

  state.guests = Math.max(1, Math.min(state.guests, max));
  state.nights = Math.max(state.nights, CONFIG.minNights);

  pills.forEach((el, i) => el.classList.toggle("on", i === state.room));
  $("#bNights").textContent = state.nights;
  $("#bGuests").textContent = state.guests;
  $("#guestLbl").textContent = `Jumlah tamu (maks. ${max})`;

  const base = usdRate * state.nights;
  const tax = base * CONFIG.tax;
  const svc = base * CONFIG.service;

  $("#sRoom").textContent = p.dataset.name;
  $("#sBase").textContent = `USD ${usdRate} × ${state.nights} malam`;
  $("#sBaseV").textContent = usd(base);
  $("#sTaxL").textContent = `Pajak ${Math.round(CONFIG.tax * 100)}%`;
  $("#sTax").textContent = usd(tax);
  $("#sSvcL").textContent = `Service ${Math.round(CONFIG.service * 100)}%`;
  $("#sSvc").textContent = usd(svc);
  $("#sTotal").textContent = usd(base + tax + svc);
}

$("#roomPills").addEventListener("click", (e) => {
  const b = e.target.closest(".pill");
  if (!b) return;
  state.room = pills.indexOf(b);
  drawBooking();
});

$("#bookForm").addEventListener("click", (e) => {
  const b = e.target.closest("[data-step]");
  if (!b) return;
  state[b.dataset.step] += +b.dataset.d;
  drawBooking();
});

$("#bookForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = $("#bErr");
  const data = {
    room: pills[state.room].dataset.name,
    nights: state.nights,
    guests: state.guests,
    checkin: $("#bDate").value,
    name: $("#bName").value.trim(),
    email: $("#bEmail").value.trim(),
  };

  if (!data.checkin || !data.name || !/^\S+@\S+\.\S+$/.test(data.email)) {
    err.textContent = "Lengkapi tanggal check-in, nama, dan email yang valid.";
    err.hidden = false;
    return;
  }

  err.hidden = true;
  if (CONFIG.endpoint) {
    try {
      await fetch(CONFIG.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      err.textContent = "Gagal mengirim, coba lagi.";
      err.hidden = false;
      return;
    }
  }

  location.href = "success.html";
});

drawBooking();
