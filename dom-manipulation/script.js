// DEFAULT QUOTES (used only if localStorage is empty)
const defaultQuotes = [
  { text: "Believe in yourself.", category: "Motivation" },
  { text: "Patience is a key to success.", category: "Wisdom" },
  { text: "Happiness comes from within.", category: "Life" }
];

// Load quotes from localStorage OR fallback to default
let quotes = JSON.parse(localStorage.getItem("quotes")) || defaultQuotes;

document.addEventListener("DOMContentLoaded", () => {
  const quoteDisplay = document.getElementById("quoteDisplay");
  const newQuoteButton = document.getElementById("newQuote");
  const formContainer = document.getElementById("formContainer");
  const exportBtn = document.getElementById("exportBtn");
  const importFile = document.getElementById("importFile");

  /* ---------------- STORAGE HELPERS ---------------- */

  function saveQuotes() {
    localStorage.setItem("quotes", JSON.stringify(quotes));
  }

  /* ---------------- SHOW RANDOM QUOTE ---------------- */

  function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selected = quotes[randomIndex];

    quoteDisplay.textContent =
      `"${selected.text}" — ${selected.category}`;

    // Session storage (last viewed quote)
    sessionStorage.setItem("lastQuote", JSON.stringify(selected));
  }

  /* ---------------- CREATE ADD QUOTE FORM ---------------- */

  function createAddQuoteForm() {
    formContainer.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Add New Quote";

    const textInput = document.createElement("input");
    textInput.id = "newQuoteText";
    textInput.placeholder = "Enter a new quote";

    const categoryInput = document.createElement("input");
    categoryInput.id = "newQuoteCategory";
    categoryInput.placeholder = "Enter quote category";

    const addBtn = document.createElement("button");
    addBtn.textContent = "Add Quote";

    addBtn.addEventListener("click", addQuote);

    formContainer.appendChild(heading);
    formContainer.appendChild(textInput);
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(categoryInput);
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(addBtn);
  }

  /* ---------------- ADD QUOTE ---------------- */

  function addQuote() {
    const text = document.getElementById("newQuoteText").value.trim();
    const category = document.getElementById("newQuoteCategory").value.trim();

    if (text === "" || category === "") {
      alert("Please fill in both fields");
      return;
    }

    quotes.push({ text, category });
    saveQuotes();

    document.getElementById("newQuoteText").value = "";
    document.getElementById("newQuoteCategory").value = "";

    alert("Quote added successfully!");
  }

  /* ---------------- EXPORT JSON ---------------- */

  function exportQuotes() {
    const jsonData = JSON.stringify(quotes, null, 2);
    const blob = new Blob([jsonData], { type: "application/json" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "quotes.json";

    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /* ---------------- IMPORT JSON ---------------- */

  function importFromJsonFile(event) {
    const fileReader = new FileReader();

    fileReader.onload = function (e) {
      const importedQuotes = JSON.parse(e.target.result);

      quotes.push(...importedQuotes);
      saveQuotes();

      alert("Quotes imported successfully!");
    };

    fileReader.readAsText(event.target.files[0]);
  }

  /* ---------------- EVENT LISTENERS ---------------- */

  newQuoteButton.addEventListener("click", showRandomQuote);
  exportBtn.addEventListener("click", exportQuotes);
  importFile.addEventListener("change", importFromJsonFile);

  /* ---------------- INITIAL LOAD ---------------- */

  showRandomQuote();
  createAddQuoteForm();

  // Expose functions for checker
  window.showRandomQuote = showRandomQuote;
  window.createAddQuoteForm = createAddQuoteForm;
  window.addQuote = addQuote;
});
