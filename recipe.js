const recipeContainer = document.getElementById('recipe-container');

async function fetchSingleRecipe() {
  const res = await fetch(
    "https://dummyjson.com/recipes/" + location.search.split("=")[1],
  );
  const recipe = await res.json();

  const recipeName = document.createElement('h1');
  const recipeImage = document.createElement('img');
  const instructionsList = document.createElement('ol');
  const container = document.createElement('div');
  const textContainer = document.createElement('div');

  textContainer.className = "text-container";
  container.className = "container";
  recipeName.textContent = recipe.name;
  recipeImage.setAttribute("src", recipe.image);

  console.log(recipe.instructions);

  for(let i = 0; i < recipe.instructions.length; i++){
    const li = document.createElement('li');
    li.textContent = recipe.instructions[i];
    instructionsList.appendChild(li);
  }

  textContainer.appendChild(recipeName);
  textContainer.appendChild(instructionsList);
  container.appendChild(textContainer);
  container.appendChild(recipeImage);
  recipeContainer.appendChild(container);
}

fetchSingleRecipe();
