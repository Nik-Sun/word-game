const API_URL = "https://script.google.com/macros/s/AKfycbwUkNPE96UsxLxeBw8LLQ5PI8YkJeq2e5idx8v7dqjuBqtpy8Itlpga1L3ySjZAX7of/exec";

const wordEl = document.getElementById("word");
const metaEl = document.getElementById("meta");
const resetBtn = document.getElementById("reset");

async function fetchNextWord() {
  const response = await fetch(API_URL, { method: "GET" });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

async function render() {
  wordEl.textContent = "Зареждане...";
  metaEl.textContent = "";
  try {
    const data = await fetchNextWord();
    if (!data || !data.content) {
      wordEl.textContent = "Няма повече думи.";
      return;
    }
    wordEl.textContent = data.content;
    if (data.lastUsed) {
      metaEl.textContent = `Последно показана: ${new Date(data.lastUsed).toLocaleString("bg-BG")}`;
    }
  } catch (err) {
    wordEl.textContent = "Грешка при зареждане.";
    metaEl.textContent = "Провери API URL и дали Apps Script е публикуван.";
  }
}

resetBtn.addEventListener("click", () => {
  render();
});

render();
