// Our data (array of objects)
const quotes = [
  { text: "Believe in yourself.", category: "Motivation" },
  { text: "Patience is a key to success.", category: "Wisdom" },
  { text: "Happiness comes from within.", category: "Life" },
];

// Select DOM elements
const quoteDisplay = document.getElementById("quoteDisplay");
const showNewQuote = document.getElementById("newQuote");
const newTextInput = document.getElementById("newQuoteText");
const newCategoryInput = document.getElementById("newQuoteCategory");

// Function to show random qoutes
function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const selected = quotes[randomIndex];
  quoteDisplay.textContent = `"${selected.text}", ${selected.category}`;
}

// Change message when button is clicked
  showNewQuote.addEventListener("click", showRandomQuote);

  function addQuote() {
    const newText = newTextInput.value.trim();
    const newCategory = newCategoryInput.value.trim();

    if (newText === "" || newCategory === "") {
      alert("Please fill in both fields.");
      return;
    }

    // Save new message to array
    quotes.push({text: newText, category: newCategory});

    // Clear the inputs
    newTextInput.value = "";
    newCategoryInput.value = "";

    alert("New message added!");
  }

  showRandomQuote();