// sample recipes
const recipes = [
  { name: "Paneer Butter Masala", img: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=800&q=80", desc: "Creamy tomato gravy with soft paneer cubes.", ingredients: ["Paneer","Butter","Tomatoes","Cream","Spices"] },
  { name: "Spaghetti Bolognese", img: "https://images.unsplash.com/photo-1589307004391-78ef12f1c46d?auto=format&fit=crop&w=800&q=80", desc: "Classic Italian pasta in rich meat sauce.", ingredients: ["Spaghetti","Beef","Tomatoes","Garlic","Olive Oil"] },
  { name: "Chocolate Brownie", img: "https://images.unsplash.com/photo-1627497305641-cf41b18b2851?auto=format&fit=crop&w=800&q=80", desc: "Rich and fudgy chocolate brownie with nuts.", ingredients: ["Cocoa","Butter","Flour","Eggs","Sugar"] },
  { name: "Grilled Sandwich", img: "https://images.unsplash.com/photo-1605475128024-c7ef95a24f7a?auto=format&fit=crop&w=800&q=80", desc: "Crispy sandwich with cheese and veggies.", ingredients: ["Bread","Cheese","Tomato","Cucumber","Butter"] },
  { name: "Pancakes", img: "https://images.unsplash.com/photo-1587731600321-d7f7e8a4c4ef?auto=format&fit=crop&w=800&q=80", desc: "Fluffy pancakes served with honey or syrup.", ingredients: ["Flour","Eggs","Milk","Butter","Maple Syrup"] },
  { name: "Margherita Pizza", img: "https://images.unsplash.com/photo-1601924928585-703a0b35b9a3?auto=format&fit=crop&w=800&q=80", desc: "Classic pizza topped with mozzarella and basil.", ingredients: ["Cheese","Basil","Tomatoes","Pizza Base"] },
  { name: "Samosa", img: "https://images.unsplash.com/photo-1603030904514-8bdf1a9bcd08?auto=format&fit=crop&w=800&q=80", desc: "Crispy Indian snack stuffed with spicy potatoes.", ingredients: ["Potato","Flour","Spices","Oil"] }
];

// main elements
const recipeContainer = document.getElementById("recipeContainer");
const recipeModal = document.getElementById("recipeModal");

// show all recipes
function loadRecipes(list) {
  recipeContainer.innerHTML = "";
  list.forEach((r) => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");
    card.innerHTML = `<img src="${r.img}" alt="${r.name}"><h3>${r.name}</h3>`;
    card.addEventListener("click", () => openModal(r));
    recipeContainer.appendChild(card);
  });
}

// open recipe box
function openModal(r) {
  document.getElementById("modalTitle").textContent = r.name;
  document.getElementById("modalImg").src = r.img;
  document.getElementById("modalDesc").textContent = r.desc;
  const list = document.getElementById("modalIngredients");
  list.innerHTML = "";
  r.ingredients.forEach(i => {
    const li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  });
  recipeModal.style.display = "flex";
}

// close modal
function closeModal() {
  recipeModal.style.display = "none";
}
window.onclick = e => { if (e.target === recipeModal) closeModal(); };

// random recipe
function randomRecipe() {
  const randomIndex = Math.floor(Math.random() * recipes.length);
  openModal(recipes[randomIndex]);
}

// add new recipe
document.getElementById("recipeForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const img = document.getElementById("image").value;
  const desc = document.getElementById("desc").value;
  const ingredients = document.getElementById("ingredients").value.split(",");
  recipes.push({ name, img, desc, ingredients });
  loadRecipes(recipes);
  alert("Recipe added successfully!");
  e.target.reset();
});

// contact form alert
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thanks for contacting us!");
  e.target.reset();
});

// dark mode
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// scroll smoothly
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// load initial recipes
loadRecipes(recipes);
