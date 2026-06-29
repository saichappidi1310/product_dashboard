

const API_URL = "https://www.course-api.com/javascript-store-products";

// Step 3:
// 

function fetchProductsThen() {
  fetch(API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error — status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log("=== fetchProductsThen() — product names ===");
      data.forEach((product) => {
        console.log(product.fields.name);
      });
    })
    .catch((error) => {
      console.error("fetchProductsThen() failed:", error.message);
    });
}

// Step 4: 
// 

async function fetchProductsAsync() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error — status: ${response.status}`);
    }

    const data = await response.json();
    displayProducts(data);

  } catch (error) {
    handleError(error);
  }
}

// Step 5:
// 

function displayProducts(products) {
  const container = document.getElementById("product-container");
  container.innerHTML = ""; // clear the loading placeholder

  const firstFive = products.slice(0, 5);

  firstFive.forEach((product) => {
    const { name, price, company, images } = product.fields;

    const imageUrl =
      images[0]?.thumbnails?.large?.url ||
      images[0]?.url ||
      "";

    // API stores price in cents 
    const formattedPrice = `$${(price / 100).toFixed(2)}`;

    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <div class="card-image">
        <img src="${imageUrl}" alt="${name}" loading="lazy" />
      </div>
      <div class="card-body">
        <p class="product-company">${company}</p>
        <h3 class="product-name">${name}</h3>
        <span class="product-price">${formattedPrice}</span>
      </div>
    `;

    container.appendChild(card);
  });
}

// Step 6: 
// 

function handleError(error) {
  console.error(`An error occurred: ${error.message}`);

  const container = document.getElementById("product-container");
  container.innerHTML = `
    <div class="error-state">
      <p>⚠️ Failed to load products. Please try again later.</p>
      <small>${error.message}</small>
    </div>
  `;
}

// Step 7: 
fetchProductsThen();   // logs all product names to the console
fetchProductsAsync();  // renders the first 5 product cards on the page