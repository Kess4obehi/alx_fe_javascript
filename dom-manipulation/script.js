// Default quotes
const defaultQuotes = [
  { text: "Believe in yourself.", category: "Motivation" },
  { text: "Patience is a key to success.", category: "Wisdom" },
  { text: "Happiness comes from within.", category: "Life" }
];

// Load quotes from localStorage
let quotes = JSON.parse(localStorage.getItem("quotes")) || defaultQuotes;

document.addEventListener("DOMContentLoaded", () => {
  const quoteDisplay = document.getElementById("quoteDisplay");
  const newQuoteButton = document.getElementById("newQuote");
  const formContainer = document.getElementById("formContainer");
  const categoryFilter = document.getElementById("categoryFilter");

  /* ---------- STORAGE ---------- */
  function saveQuotes() {
    localStorage.setItem("quotes", JSON.stringify(quotes));
  }

  /* ---------- SHOW RANDOM QUOTE ---------- */
  function showRandomQuote(filteredQuotes = quotes) {
    if (filteredQuotes.length === 0) {
      quoteDisplay.textContent = "No quotes found for this category.";
      return;
    }

    const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    const selected = filteredQuotes[randomIndex];

    quoteDisplay.textContent =
      `"${selected.text}" — ${selected.category}`;
  }

  /* ---------- POPULATE CATEGORIES ---------- */
  function populateCategories() {
    categoryFilter.innerHTML = "";

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "All Categories";
    categoryFilter.appendChild(allOption);

    const categories = [...new Set(quotes.map(q => q.category))];

    categories.forEach(category => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    });

    // Restore last selected filter
    const savedFilter = localStorage.getItem("selectedCategory");
    if (savedFilter) {
      categoryFilter.value = savedFilter;
      filterQuotes();
    }
  }

  /* ---------- FILTER QUOTES ---------- */
  function filterQuotes() {
    const selectedCategory = categoryFilter.value;
    localStorage.setItem("selectedCategory", selectedCategory);

    if (selectedCategory === "all") {
      showRandomQuote(quotes);
    } else {
      const filtered = quotes.filter(
        quote => quote.category === selectedCategory
      );
      showRandomQuote(filtered);
    }
  }

  /* ---------- CREATE ADD QUOTE FORM ---------- */
  function createAddQuoteForm() {
    formContainer.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = "Add New Quote";

    const textInput = document.createElement("input");
    textInput.id = "newQuoteText";
    textInput.placeholder = "Enter a new quote";

    const categoryInput = document.createElement("input");
    categoryInput.id = "newQuoteCategory";
    categoryInput.placeholder = "Enter quote category";

    const addBtn = document.createElement("button");
    addBtn.textContent = "Add Quote";
    addBtn.addEventListener("click", addQuote);

    formContainer.appendChild(title);
    formContainer.appendChild(textInput);
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(categoryInput);
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(document.createElement("br"));
    formContainer.appendChild(addBtn);
  }

  /* ---------- ADD QUOTE ---------- */
  function addQuote() {
    const text = document.getElementById("newQuoteText").value.trim();
    const category = document.getElementById("newQuoteCategory").value.trim();

    if (text === "" || category === "") {
      alert("Please fill in both fields");
      return;
    }

    quotes.push({ text, category });
    saveQuotes();

    populateCategories(); // update dropdown
    alert("Quote added successfully!");

    document.getElementById("newQuoteText").value = "";
    document.getElementById("newQuoteCategory").value = "";
  }

  /* ---------- EVENTS ---------- */
  newQuoteButton.addEventListener("click", filterQuotes);
  categoryFilter.addEventListener("change", filterQuotes);

  /* ---------- INIT ---------- */
  populateCategories();
  createAddQuoteForm();
  filterQuotes();

  // Expose for checker
  window.populateCategories = populateCategories;
  window.filterQuotes = filterQuotes;
  window.addQuote = addQuote;
});

/* ---------------- SERVER SYNC SIMULATION ---------------- */

const syncBtn = document.getElementById("syncBtn");
const syncStatus = document.getElementById("syncStatus");

// Simulated server fetch (JSONPlaceholder)
async function fetchQuotesFromServer() {
  syncStatus.textContent = "Syncing with server...";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=5"
    );

    const data = await response.json();

    const serverQuotes = data.map(post => ({
      text: post.title,
      category: "Server"
    }));

    syncQuotes(serverQuotes);
  } catch (error) {
    syncStatus.textContent = "Server sync failed.";
  }
}


/* ---------------- CONFLICT RESOLUTION ---------------- */

function syncQuotes(serverQuotes) {
  const localQuotes = JSON.parse(localStorage.getItem("quotes")) || [];

  // SERVER WINS (conflict resolution)
  quotes = serverQuotes;

  localStorage.setItem("quotes", JSON.stringify(quotes));

  syncStatus.textContent =
    "Quotes synced from server. Server data took precedence.";

  populateCategories();
  filterQuotes();
  postQuotesToServer();

}

async function postQuotesToServer() {
  try {
    await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify(quotes),
      headers: {
        "Content-Type": "application/json"
      }
    });
  } catch (error) {
    console.log("Failed to post quotes");
  }
}


/* ---------------- PERIODIC SYNC ---------------- */

setInterval(fetchQuotesFromServer, 30000);
syncBtn.addEventListener("click", fetchQuotesFromServer);

window.fetchQuotesFromServer = fetchQuotesFromServer;
window.syncQuotes = syncQuotes;


