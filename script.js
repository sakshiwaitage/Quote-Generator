const quoteEl = document.getElementById("quote");
const btn = document.getElementById("new-quote");

// fetch a quote from QuoteSlate
function getQuote() {
  fetch("https://quoteslate.vercel.app/api/quotes/random")
    .then(res => {
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      return res.json();
    })
    .then(data => {
      quoteEl.textContent = `${data.quote} — ${data.author}`;
    })
    .catch(err => {
      quoteEl.textContent = "Oops! Couldn't fetch a quote.";
      console.error("Error fetching quote:", err);
    });
}

btn.addEventListener("click", () => {
  quoteEl.classList.remove("typewriter");
  getQuote();
});
