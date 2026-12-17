/*
   home.js — Logika bar "Cek ketersediaan" di halaman Home
   Mengirim parameter tanggal, malam & tamu ke booking.html
*/
$("#hbDate").min = TODAY;

$("#hbBtn").addEventListener("click", () => {
  const params = new URLSearchParams({
    checkin: $("#hbDate").value,
    nights: $("#hbNights").value,
    guests: $("#hbGuests").value,
  });
  location.href = `booking.html?${params.toString()}`;
});
