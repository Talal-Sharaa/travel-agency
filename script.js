// Global variable to store travel data
let travelData = [];

// Load travel data when the page loads
document.addEventListener("DOMContentLoaded", function () {
  loadTravelData();
  setupEventListeners();
});

async function loadTravelData() {
  try {
    const response = await fetch("travel_recommendation_api.json");
    if (!response.ok) {
      throw new Error("Failed to load travel data");
    }
    travelData = await response.json();
  } catch (error) {
    console.error("Error loading travel data:", error);
    // Fallback data in case fetch fails
    travelData = [
      {
        id: 1,
        name: "Maldives Beach",
        imageUrl:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        description: "Crystal clear waters and white sandy beaches.",
        category: "beach",
      },
      {
        id: 2,
        name: "Santorini, Greece",
        imageUrl:
          "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400",
        description:
          "Famous for its stunning sunsets and white-washed buildings.",
        category: "beach",
      },
      {
        id: 3,
        name: "Angkor Wat Temple",
        imageUrl:
          "https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=400",
        description: "A magnificent ancient temple complex in Cambodia.",
        category: "temple",
      },
      {
        id: 4,
        name: "Borobudur Temple",
        imageUrl:
          "https://images.unsplash.com/photo-1582515073490-39981397c445?w=400",
        description: "The world's largest Buddhist temple in Indonesia.",
        category: "temple",
      },
      {
        id: 5,
        name: "Japan",
        imageUrl:
          "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=400",
        description: "Experience traditional culture and modern technology.",
        category: "country",
      },
      {
        id: 6,
        name: "Switzerland",
        imageUrl:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
        description: "Known for breathtaking alpine scenery.",
        category: "country",
      },
    ];
  }
}

function setupEventListeners() {
  const searchBtn = document.getElementById("search-btn");
  const clearBtn = document.getElementById("clear-btn");
  const searchInput = document.getElementById("search-input");
  const contactForm = document.getElementById("contact-form");

  if (searchBtn) {
    searchBtn.addEventListener("click", performSearch);
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", clearResults);
  }

  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        performSearch();
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", handleContactForm);
  }
}

function performSearch() {
  const searchInput = document.getElementById("search-input");
  const resultsDiv = document.getElementById("results");

  if (!searchInput || !resultsDiv) return;

  const searchTerm = searchInput.value.trim().toLowerCase();

  if (searchTerm === "") {
    alert("Please enter a search term.");
    return;
  }

  // Filter travel data based on search term
  const filteredResults = travelData.filter((item) => {
    return (
      item.name.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm)
    );
  });

  // Display results
  displayResults(filteredResults);
}

function displayResults(results) {
  const resultsDiv = document.getElementById("results");

  if (!resultsDiv) return;

  resultsDiv.innerHTML = "";

  if (results.length === 0) {
    resultsDiv.innerHTML = "<p>No destinations found matching your search.</p>";
    return;
  }

  results.forEach((result) => {
    const resultCard = document.createElement("div");
    resultCard.className = "result-card";

    resultCard.innerHTML = `
            <img src="${result.imageUrl}" alt="${result.name}" onerror="this.src='https://via.placeholder.com/400x200?text=Image+Not+Available'">
            <h4>${result.name}</h4>
            <p>${result.description}</p>
        `;

    resultsDiv.appendChild(resultCard);
  });
}

function clearResults() {
  const searchInput = document.getElementById("search-input");
  const resultsDiv = document.getElementById("results");

  if (searchInput) {
    searchInput.value = "";
  }

  if (resultsDiv) {
    resultsDiv.innerHTML = "";
  }
}

function handleContactForm(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields.");
    return;
  }

  // In a real application, you would send this data to a server
  alert(
    `Thank you for your message, ${name}! We will get back to you at ${email} soon.`,
  );

  // Clear the form
  document.getElementById("contact-form").reset();
}
