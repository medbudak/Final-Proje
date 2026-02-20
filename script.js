/* DARK MODE */
const toggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme") || "dark";

document.documentElement.setAttribute("data-theme", savedTheme);
toggle.textContent = savedTheme === "light" ? "🌙" : "☀️";

toggle.addEventListener("click", () => {
    let current = document.documentElement.getAttribute("data-theme");
    let next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    toggle.textContent = next === "light" ? "🌙" : "☀️";
});

/* MALİYET HESAPLAMA */
document.getElementById("btnHesapla").addEventListener("click", () => {
    let gameCount = parseInt(document.getElementById("gameCount").value) || 0;
    let ssd = parseInt(document.getElementById("SSD").value) || 0;
    let seo = document.getElementById("seoService").checked ? 500 : 0;
    let support = document.getElementById("gameSupport").checked ? 500 : 0;

    let total = (gameCount * 200) + (ssd * 100) + seo + support;

    document.getElementById("result").textContent =
        "Tahmini Tutar: " + total + " TL";
});

/* DÖVİZ ÇEVİRİCİ */
async function convert() {
    const amount = document.getElementById("amount").value;
    const from = document.getElementById("fromCurrency").value;
    const to = document.getElementById("toCurrency").value;

    if (!amount) {
        document.getElementById("result2").innerText = "Lütfen miktar girin.";
        return;
    }

    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await res.json();

    const rate = data.rates[to];
    const result = (amount * rate).toFixed(2);

    document.getElementById("result2").innerText =
        `${amount} ${from} = ${result} ${to}`;
}
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
