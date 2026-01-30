document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("quoteBtn");
  const quoteEl = document.getElementById("quote");
  const authorEl = document.getElementById("author");
  const loadingEl = document.getElementById("loading");

  async function getQuote() {
    loadingEl.classList.remove("hidden");
    quoteEl.textContent = "";
    authorEl.textContent = "";

    try {
      const response = await fetch("https://api.quotable.io/random");

      if (!response.ok) {
        throw new Error("Failed to fetch quote");
      }

      const data = await response.json();

      quoteEl.textContent = `"${data.content}"`;
      authorEl.textContent = `— ${data.author}`;
    } catch (error) {
      quoteEl.textContent = "⚠️ Unable to fetch quote. Please try again.";
    } finally {
      loadingEl.classList.add("hidden");
    }
  }

  btn.addEventListener("click", getQuote);
});
