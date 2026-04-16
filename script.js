// const x = fetch('https://dummyjson.com/recipes');

// x.then(function(hamada){
//     console.log("hello");
//     const data = hamada.json();

//     data.then(function(ahmed){
//         console.log(ahmed.recipes[0].name);
//     });
// });

// const x = fetch("https://dummyjson.com/recipes");

// x.then(function (res) {
//   console.log(res);
//   return res.json();
// }).then(function (data) {
//   console.log(data);
// });

// function testNormal(){
//     const res = fetch("https://dummyjson.com/recipes");
//     console.log(res);
// }

// ==========================

const loading = document.getElementById("loading");
let recipes = [];

async function fetchProducts() {
  try {
    const res = await fetch("https://dummyjson.com/recipes");
    if (!res.ok) throw "Request failed";

    const data = await res.json();
    recipes = data.recipes;

    // document.write(data.recipes[0].name)
    loading.style.display = "none";

    for (let i = 0; i < data.recipes.length; i++) {
      const recipeContainer = document.createElement("div");
      const textContainer = document.createElement("div");
      const chipContainer = document.createElement("div");
      const cuisineChip = document.createElement("span");
      const difficultyChip = document.createElement("span");
      const review = document.createElement("p");
      const h1 = document.createElement("h1");
      const img = document.createElement("img");

      recipeContainer.className = "recipe-container";
      chipContainer.className = "chip-container";
      img.setAttribute("src", data.recipes[i].image);
      h1.textContent = data.recipes[i].name;
      review.innerHTML =
        '<i class="fa-solid fa-star"></i>' + data.recipes[i].rating;
      cuisineChip.textContent = data.recipes[i].cuisine;
      difficultyChip.textContent = data.recipes[i].difficulty;

      chipContainer.appendChild(cuisineChip);
      chipContainer.appendChild(difficultyChip);
      recipeContainer.appendChild(img);
      textContainer.appendChild(h1);
      textContainer.appendChild(review);
      textContainer.appendChild(chipContainer);
      recipeContainer.appendChild(textContainer);
      document.body.appendChild(recipeContainer);
    }
  } catch (error) {
    console.log("Something went wrong", error);
    alert("An error happened, please reload");
  }
}

document.body.addEventListener("click", function (e) {
  const recipeDivsArr = Array.from(
    document.querySelectorAll(".recipe-container"),
  );

  const clickedRecipeIndex = recipeDivsArr.indexOf(
    e.target.closest(".recipe-container"),
  );

  location.href = "recipe.html?id=" + recipes[clickedRecipeIndex].id;
});

fetchProducts();

const sideMenuButton = document.getElementById("nav-button");
const sideMenu = document.getElementById("side-menu");
const closeNavButton = document.getElementById('close-nav-button');

sideMenuButton.addEventListener("click", function(){
    sideMenu.style.display = "block";
});

closeNavButton.addEventListener("click", function(){
    sideMenu.style.display = 'none';
})