const loadBtn = document.getElementById("loadBtn");
const messageEl = document.getElementById("message");
const restaurantListEl = document.getElementById("restaurantList");

const restaurants = [
  {
    name: "Spice Route Kitchen",
    category: "South Indian & Biryani",
    location: "MG Road",
    rating: "4.6 ★"
  },
  {
    name: "Urban Hearth Pizza",
    category: "Wood-Fired Pizza & Pasta",
    location: "Benz Circle",
    rating: "4.4 ★"
  },
  {
    name: "Green Bowl Café",
    category: "Salads, Wraps & Smoothies",
    location: "Labbipet",
    rating: "4.7 ★"
  }
];

function renderRestaurants(items) {
  restaurantListEl.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "restaurant-card";

    card.innerHTML = `
      <h2>${item.name}</h2>
      <p class="meta"><strong>Category:</strong> ${item.category}</p>
      <p class="meta"><strong>Location:</strong> ${item.location}</p>
      <p class="rating">${item.rating}</p>
    `;

    restaurantListEl.appendChild(card);
  });
}

loadBtn.addEventListener("click", () => {
  messageEl.textContent = "Loading restaurants...";
  loadBtn.disabled = true;

  setTimeout(() => {
    renderRestaurants(restaurants);
    messageEl.textContent = `Showing ${restaurants.length} restaurants.`;
    loadBtn.disabled = false;
  }, 400);
});
