// Quotes array
const quotes = [
  { text: "Believe in yourself.", category: "Motivation" },
  { text: "Patience is a key to success.", category: "Wisdom" },
  { text: "Happiness comes from within.", category: "Life" }
];

document.addEventListener("DOMContentLoaded", () => {
  const quoteDisplay = document.getElementById("quoteDisplay");
  const newQuoteButton = document.getElementById("newQuote");
  const formContainer = document.getElementById("formContainer");

  // REQUIRED FUNCTION — displayRandomQuote / showRandomQuote
  function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIndex];

    quoteDisplay.textContent =
      `"${selectedQuote.text}" — ${selectedQuote.category}`;
  }

  // REQUIRED FUNCTION — createAddQuoteForm
  function createAddQuoteForm() {
    // Clear container
    formContainer.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Add New Quote";

    const quoteInput = document.createElement("input");
    quoteInput.id = "newQuoteText";
    quoteInput.placeholder = "Enter a new quote";

    const categoryInput = document.createElement("input");
    categoryInput.id = "newQuoteCategory";
    categoryInput.placeholder = "Enter quote category";

    const addButton = document.createElement("button");
    addButton.textContent = "Add Quote";

    addButton.addEventListener("click", addQuote);

    // Append elements
    formContainer.appendChild(heading);
    formContainer.appendChild(quoteInput);
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(categoryInput);
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(addButton);
  }

  // REQUIRED FUNCTION — addQuote
  function addQuote() {
    const textInput = document.getElementById("newQuoteText");
    const categoryInput = document.getElementById("newQuoteCategory");

    const text = textInput.value.trim();
    const category = categoryInput.value.trim();

    if (text === "" || category === "") {
      alert("Please fill in both fields");
      return;
    }

    quotes.push({ text, category });

    textInput.value = "";
    categoryInput.value = "";

    alert("Quote added successfully!");
  }

  // Event listener
  newQuoteButton.addEventListener("click", showRandomQuote);

  // Initialize
  showRandomQuote();
  createAddQuoteForm();

  window.showRandomQuote = showRandomQuote;
  window.createAddQuoteForm = createAddQuoteForm;
  window.addQuote = addQuote;
});
