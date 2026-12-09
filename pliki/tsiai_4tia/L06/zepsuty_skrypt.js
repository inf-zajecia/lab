// Plik startowy do debugowania — TSiAI L06 (Ćw. 1 i Ćw. 2)
// Otwórz pulapki_js.html i włącz DevTools (F12 -> Console), aby zobaczyć komunikaty błędów!

// --- Ćwiczenie 1: 4 pułapki ---
const val1 = Number(document.getElementById("z1").value);
document.getElementById("b1").addEventListener("click", () => {
  document.getElementById("w1").textContent = val1 * val1;
});

document.getElementById("b2").addEventListener("click", () => {
  const a = document.getElementById("z2a").value;
  const b = document.getElementById("z2b").value;
  document.getElementById("w2").textContent = "Suma: " + a + b;
});

document.getElementById("b3").addEventListener("click", () => {
  document.getElementById("w3").textContent = document.getElementById("z3").value;
});

document.getElementById("b4").addEventListener("click", () => {
  document.getElementByid("w4").innerHtml = "<b>OK</b>";
});

// --- Ćwiczenie 2: 6 błędów w kodzie kalkulatora ---
const btn = document.getElementById("#przycisk");
const pole = document.getElementById("metry");
const rabat = document.getElementById("rabat");
const wynik = document.getElementById("wynik");

btn.addEventListener("click", oblicz());

function oblicz() {
  let m = parseFloat(pole.innerHTML);
  if (rabat.value === true) m *= 0.9;
  wynik.style.font-size = 24;
  wynik.textContent = "Koszt: " + (m * 50) + " zł";
}
