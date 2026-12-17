/* 
   config.js — Pengaturan global & fungsi helper
*/
const CONFIG = {
  tax: 0.1, // pajak pemerintah 10%
  service: 0.09, // service charge 9%
  minNights: 2,
  endpoint: "", // opsional: URL backend penerima POST JSON booking
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const usd = (amount) => "USD " + amount.toFixed(2);
const TODAY = new Date().toISOString().split("T")[0];
