import { getPRoductCategories, renderCategories } from "./product.js";

let mealAreaSection = document.querySelector(
  "#search-filters-section div div:nth-child(2)",
);
let mealCatSection = document.querySelector(
  "#meal-categories-section #categories-grid ",
);
let sidebar = document.getElementById("sidebar");
let recipeSection = document.getElementById("recipes-grid");
let AllRecipes = [];
let gridBtn = document.getElementById("grid-view-btn");
let listBtn = document.getElementById("list-view-btn");

let recipeCount = document.getElementById("recipes-count");
let inputSearch = document.getElementById("search-input");
let cssColor = [
  {
    color1: `from-amber-50`,
    color2: `to-orange-50`,
    border: `border border-amber-200`,
    borderhover: `hover:border-amber-40`,
    iconName: `fa-drumstick-bite`,
  },
  {
    color1: `from-red-50`,
    color2: `to-rose-50`,
    border: `border-red-200`,
    borderhover: `hover:border-red-400`,
    iconName: `fa-drumstick-bite`,
  },
  {
    color1: `from-pink-50`,
    color2: `to-rose-50`,
    border: `border-pink-200`,
    borderhover: `hover:border-pink-400`,
    iconName: `fa-drumstick-bite`,
  },
  {
    color1: `from-slate-50`,
    color2: `to-gray-50`,
    border: `border border-slate-200`,
    borderhover: `hover:border-slate-400`,
    iconName: `fa-cake-candles`,
  },
  {
    color1: `from-cyan-50`,
    color2: `to-blue-50`,
    border: `border-cyan-200`,
    borderhover: `hover:border-cyan-400`,
    iconName: `fa-bowl-food`,
  },
  {
    color1: `from-green-50`,
    color2: `to-emerald-50`,
    border: `border-green-200`,
    borderhover: `hover:border-green-400`,
    iconName: `fa-bowl-rice`,
  },
  {
    color1: `from-teal-50`,
    color2: `to-cyan-50`,
    border: `border-teal-200`,
    borderhover: `hover:border-teal-400`,
    iconName: `fa-fish`,
  },
  {
    color1: `from-lime-40`,
    color2: `to-green-50`,
    border: `border-lime-200`,
    borderhover: `hover:border-lime-400`,
    iconName: `fa-bacon`,
  },
  {
    color1: `from-amber-50`,
    color2: `to-orange-50`,
    border: `border border-amber-200`,
    borderhover: `hover:border-amber-40`,
    iconName: `fa-utensils`,
  },
  {
    color1: `from-green-50`,
    color2: `to-emerald-50`,
    border: `border-green-200`,
    borderhover: `hover:border-green-400`,
    iconName: `fa-drumstick-bite`,
  },
  {
    color1: `from-cyan-50`,
    color2: `to-blue-50`,
    border: `border-cyan-200`,
    borderhover: `hover:border-cyan-400`,
    iconName: `fa-drumstick-bite`,
  },
  {
    color1: `from-lime-40`,
    color2: `to-green-50`,
    border: `border-lime-200`,
    borderhover: `hover:border-lime-400`,
    iconName: `fa-leaf`,
  },
  {
    color1: `from-lime-40`,
    color2: `to-green-50`,
    border: `border-lime-200`,
    borderhover: `hover:border-lime-400`,
    iconName: `fa-plant-wilt`,
  },
];
let gridOrList = "";
const mainContent = document.getElementById("main-content");
let mainContentId = [];
Array.from(mainContent.children).forEach((child) => {
  mainContentId.push(child.id);
});

let recipeGrid = document.querySelector("#all-recipes-section #recipes-grid");
let RecipeDataForAnalyz = {};

let recipeName = "";
let recipeIngredients = [];

let logMealbtn = document.getElementById("log-meal-btn");

let localStorageKey = "nutriplan_daily_log";

let dateToday = getTodayKey();

let totalCalories = document.getElementById("Calories-Total");
let totalProtein = document.getElementById("Protein-total");
let totalFat = document.getElementById("Fat-Total");
let totalCarbs = document.getElementById("Carbs-Total");
let logeedMealConatiner = document.getElementById("logged-items-list");
let SavedMeal = {
  meals: [
    {
      type: "",
      name: "",
      mealId: "",
      loggedAt: "",

      category: "",
      thumbnail: "",
      nutrition: {
        calories: 0,
        carbs: 0,
        protein: 0,
        fat: 0,
      },
    },
  ],

  totalCalories: 0,
  totalCarbs: 0,
  totalFat: 0,
  totalProtein: 0,
};
let mealType = "";
let mealName = "";
let SelectedmealId = "";
let mealcategory = "";
let mealcthumbnail = "";

let mealcalories;
let mealcarbs;
let mealprotein;
let mealfat;

/*------------------------------------API ------------------------------------------------ */
async function getMealFilterArea() {
  let mealFilterAreaCalling = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/areas",
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );
  let response = await mealFilterAreaCalling.json();
  let mealFilterAreaData = await response.results;

  return mealFilterAreaData;
}
getMealFilterArea().then((mealArea) => {
  let mealFilterCartona = "";
  for (let i = 0; i < 10; i++) {
    mealFilterCartona += mealFilterAreaDesign(mealArea[i].name);
  }
  mealAreaSection.innerHTML += mealFilterCartona;
});

function mealFilterAreaDesign(name) {
  return `  <button
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
              data-section=${name}
              >
              ${name}
            </button>`;
}

async function getMealFilterCategories() {
  let mealFilterCategoriesCalling = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/categories",
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );
  let response = await mealFilterCategoriesCalling.json();
  let mealFilterCategoriesData = await response.results;

  return mealFilterCategoriesData;
}

getMealFilterCategories().then((categoryMeal) => {
  let mealFilterCategoryCartona = "";
  for (let i = 0; i < 12; i++) {
    mealFilterCategoryCartona += mealFilterCategoryDesign(
      categoryMeal[i].name,
      categoryMeal[i].id,
    );
  }
  mealCatSection.innerHTML += mealFilterCategoryCartona;
});

function mealFilterCategoryDesign(name, id) {
  return `      <div
              class="category-card bg-gradient-to-br ${cssColor[id].color1} ${
                cssColor[id].color2
              } rounded-xl p-3 border ${cssColor[id].border} ${
                cssColor[id].borderhover
              } hover:shadow-md cursor-pointer transition-all group"
              data-category=${name}
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br ${
                    cssColor[id].color1 + "0"
                  } ${
                    cssColor[id].color2 + "0"
                  } rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid  ${cssColor[id].iconName}"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${name}</h3>
                </div>
              </div>
            </div>`;
}

async function getMealFilter() {
  let mealFilterCalling = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25",
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );
  let response = await mealFilterCalling.json();
  let mealFilterData = await response.results;
  return mealFilterData;
}
getMealFilter().then(renderRecipes);

function renderRecipes(recipeDetail) {
  let recipeDetailCartona = "";

  for (let i = 0; i < recipeDetail.length; i++) {
    recipeDetailCartona += recipeCard(recipeDetail[i]);
    AllRecipes.push(recipeDetail[i]);
  }
  recipeSection.innerHTML = "";
  recipeSection.innerHTML += recipeDetailCartona;
}
function recipeCard(Recipe) {
  return `
     <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id=${Recipe.id}
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src=${Recipe.thumbnail}
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                   ${Recipe.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${Recipe.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${Recipe.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${Recipe.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${Recipe.area}
                  </span>
                </div>
              </div>
            </div>`;
}

async function getMealFilterByArea(FilteredArea) {
  let mealFilterCalling = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/search?",
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );

  let mealFilterCalling_2 = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/random",
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );
  let response = await mealFilterCalling.json();
  let responseRandom = await mealFilterCalling_2.json();
  let mealFilterData = await response.results;
  let mealFilterDataRandom = await responseRandom.results;
  let FilteredData = [];
  for (let i = 0; i < mealFilterData.length; i++) {
    if (mealFilterData[i].area == FilteredArea) {
      FilteredData.push(mealFilterData[i]);
    }
  }
  for (let i = 0; i < mealFilterDataRandom.length; i++) {
    if (mealFilterDataRandom[i].area == FilteredArea) {
      FilteredData.push(mealFilterDataRandom[i]);
    }
  }

  return FilteredData;
}

/*------------------------------------Area Filter Section ------------------------------------------------ */
mealAreaSection.addEventListener("click", function (eInfo) {
  //console.log(eInfo.target.closest("button").dataset.section);
  let SelectedArea = eInfo.target.closest("button").dataset.section;
  getMealFilterByArea(SelectedArea).then(renderRecipes);
});
/*------------------------------------Category Filter Section ------------------------------------------------ */
mealCatSection.addEventListener("click", function (eInfo) {
  //console.log(eInfo.target.closest(".category-card").dataset.category);
  const card = eInfo.target.closest(".category-card");
  if (!card) return; // prevent exception

  let mealSelectedCategory = card.dataset.category;

  SelectedCategory(mealSelectedCategory).then(renderRecipes);
  recipeCount.innerHTML = `Showing 20 ${mealSelectedCategory} recipes`;
});

async function SelectedCategory(mealSelectedCategory) {
  let mealCatFilteringCalling = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/filter?category=${mealSelectedCategory}&page=1&limit=25`,
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );
  let data = await mealCatFilteringCalling.json();
  let returedCatData = await data.results;

  return returedCatData;
}

/*------------------------------------Search Filter Section ------------------------------------------------ */
inputSearch.addEventListener("input", function () {
  let mealName = inputSearch.value;
  //console.log(mealName);
  getMealBySearch(mealName).then(renderRecipes);
});

async function getMealBySearch(serachMeal) {
  let mealSearchMealCalling = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/search?q=${serachMeal}&page=1&limit=25`,
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );
  let data = await mealSearchMealCalling.json();
  let returedCatData = await data.results;

  return returedCatData;
}

/*------------------------------------Show&Hide  Recipe Details ------------------------------------------------ */
recipeGrid.addEventListener("click", async function (eInfo) {
  const card = eInfo.target.closest(".recipe-card");
  if (!card) return;
  //console.log(card.dataset.mealId);
  let mealId = card.dataset.mealId;
  SelectedmealId = mealId;
  await getmMealDetails(mealId)
    .then((mealData) => {
      const design =
        MealDetailsHeroSection(mealData) +
        MealDetailsAction(mealData) +
        MealDetailsContent(mealData);
      return design;
    })
    .then((design) => {
      document.querySelector("#meal-Details").innerHTML = design;
    });

  getNuturionMeal().then((data) => {
    document.getElementById("nutrition-section").innerHTML =
      nutritionSectionDesign(data);
  });
  document.getElementById("search-filters-section").classList.add("hidden");
  document.getElementById("meal-categories-section").classList.add("hidden");
  document.getElementById("all-recipes-section").classList.add("hidden");
  document.getElementById("meal-details").classList.remove("hidden");

  //document.querySelector("#meal-details div").innerHTML+=design;
});

async function getmMealDetails(MealId) {
  let getMealById = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/${MealId}`,
    {
      method: "GET",
      headers: { "Content-Type": "appliction/json" },
    },
  );
  let mealIdResponse = await getMealById.json();
  let MealDate = mealIdResponse.result;
  return MealDate;
}

async function getNuturionMeal() {
  console.log("recipeName:", recipeName);
  console.log("recipeIngredients:", recipeIngredients);
  console.log("Is array?", Array.isArray(recipeIngredients));
  console.log("Type:", typeof recipeIngredients);
  let recipebody = {
    recipeName: recipeName,
    ingredients: recipeIngredients,
  };
  let nutritionData = await fetch(
    `https://nutriplan-api.vercel.app/api/nutrition/analyze`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "f4Jd8SIPewPwgnX7fzCtgcH8w8zujBq6FLowGlKE",
      },
      body: JSON.stringify(recipebody),
    },
  );
  let nutritionResponse = await nutritionData.json();
  console.log(nutritionResponse.data);
  console.log({
    recipeName: recipeName,
    ingredients: recipeIngredients,
  });
  return nutritionResponse.data;
}

function MealDetailsHeroSection(mealDate) {
  recipeName = mealDate.name;
  mealType = "meal";
  mealName = mealDate.name;
  mealcategory = mealDate.categor;
  mealcthumbnail = mealDate.thumbnail;
  return `
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src=${mealDate.thumbnail}
                alt=${mealDate.name}
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${mealDate.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${mealDate.area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >Casserole</span
                  >
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${mealDate.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

`;
}

function MealDetailsAction(mealDate) {
  // console.log(mealDate);
  return `
      <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id=${mealDate.id}
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

`;
}

function MealDetailsContent(mealDate) {
  //console.log(mealDate.ingredients);
  RecipeDataForAnalyz = {};
  RecipeDataForAnalyz.title = mealDate.name;
  RecipeDataForAnalyz.ingredients = mealDate.ingredients;

  let IngredientsCartona = "";
  let InstructionsCartona = "";

  let VideoSection = "";

  if (!mealDate.youtube) {
    VideoSection = `
     <div class="bg-white rounded-2xl shadow-lg p-6 hidden">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src=${getEmbedUrl(mealDate.youtube)}
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>`;
  } else {
    VideoSection = `
     <div class="bg-white rounded-2xl shadow-lg p-6 ">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src=${getEmbedUrl(mealDate.youtube)}
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>`;
  }
  for (let i = 0; i < mealDate.ingredients.length; i++) {
    recipeIngredients.push(
      mealDate.ingredients[i].measure +
        " " +
        mealDate.ingredients[i].ingredient,
    );
    IngredientsCartona += `

                  
         
              
                   <div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${mealDate.ingredients[i].measure}</span> ${mealDate.ingredients[i].ingredient}
                    </span>
                  </div>
                  
                  `;
  }

  for (let i = 0; i < mealDate.instructions.length; i++) {
    InstructionsCartona += `

                  
                  
                  
                  <div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                       ${i + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                     ${mealDate.instructions[i]}.
                    </p>
                  </div>
                  
                  
                  
                  
                  
                  
                  
                  
                  `;
  }

  return `

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
    <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${mealDate.ingredients.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${IngredientsCartona}
                  <div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">3/4 cup</span> soy
                      sauce
                    </span>
                  </div>
            
                </div>
              </div>              

              <!-- Instructions -->
                      <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                 ${InstructionsCartona}
                
                </div>
              </div>

              <!-- Video Section -->
              ${VideoSection}


             <div class="space-y-6" id="nutrition-section">


            </div>

    





`;
}

function calculateMicronutrientPercentages({
  protein,
  carbs,
  fat,
  fiber,
  sugar,
}) {
  // Daily Values
  const DV = {
    vitaminA: 900, // mcg
    vitaminC: 75, // mg
    iron: 18, // mg
    calcium: 1000, // mg
  };

  // Estimated micronutrients (approximation)
  const vitaminA = fiber * 30 + carbs * 10; // mcg
  const vitaminC = carbs * 1.5 + sugar * 2; // mg
  const iron = protein * 0.8; // mg
  const calcium = protein * 15 + fiber * 20; // mg

  return {
    vitaminA: Math.min((vitaminA / DV.vitaminA) * 100, 100).toFixed(0),
    vitaminC: Math.min((vitaminC / DV.vitaminC) * 100, 100).toFixed(0),
    iron: Math.min((iron / DV.iron) * 100, 100).toFixed(0),
    calcium: Math.min((calcium / DV.calcium) * 100, 100).toFixed(0),
  };
}

function nutritionSectionDesign(nutrionMealData) {
  const percentages = calculateMicronutrientPercentages({
    protein: nutrionMealData.totals.protein,
    carbs: nutrionMealData.totals.carbs,
    fat: nutrionMealData.totals.fat,
    fiber: nutrionMealData.totals.fiber,
    sugar: nutrionMealData.totals.sugar,
  });

  mealcalories = nutrionMealData.totals.calories;
  mealcarbs = nutrionMealData.totals.carbs;
  mealprotein = nutrionMealData.totals.protein;
  mealfat = nutrionMealData.totals.fat;
  return `
  

         <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${nutrionMealData.totals.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: 1940 cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrionMealData.totals.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: 84%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrionMealData.totals.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: 17%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrionMealData.totals.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: 12%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrionMealData.totals.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: 14%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrionMealData.totals.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: 24%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">${percentages.vitaminA}%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">${percentages.vitaminC}%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">${percentages.calcium}%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">${percentages.iron}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        
 
   
          

  `;
}

document.addEventListener("click", function (e) {
  if (e.target.closest("#back-to-meals-btn")) {
    console.log("clicked");
    document
      .getElementById("search-filters-section")
      .classList.remove("hidden");
    document
      .getElementById("meal-categories-section")
      .classList.remove("hidden");
    document.getElementById("all-recipes-section").classList.remove("hidden");
    document.getElementById("meal-details").classList.add("hidden");
  } else if (e.target.closest("#log-meal-btn")) {
    let storedLog = JSON.parse(localStorage.getItem(localStorageKey)) || {};

    if (!storedLog[dateToday]) {
      storedLog[dateToday] = SavedMeal;
    }
    let totalCalories = storedLog[dateToday].totalCalories || 0;

    let totalProtein = storedLog[dateToday].totalProtein || 0;
    let totalCarbs = storedLog[dateToday].totalCarbs || 0;
    let totalFat = storedLog[dateToday].totalFat || 0;
    storedLog[dateToday].meals.push({
      type: mealType,
      name: mealName,
      mealId: SelectedmealId,
      loggedAt: new Date().toISOString(),
      category: mealcategory,
      thumbnail: mealcthumbnail,
      nutrition: {
        calories: mealcalories,
        carbs: mealcarbs,
        protein: mealprotein,
        fat: mealfat,
      },
    });

    storedLog[dateToday].totalCalories += mealcalories;
    storedLog[dateToday].totalProtein += mealprotein;
    storedLog[dateToday].totalCarbs += mealcarbs;
    storedLog[dateToday].totalFat += mealfat;

    localStorage.setItem(localStorageKey, JSON.stringify(storedLog));

    Swal.fire({
      title: "Good job!",
      text: "Meal Added Successfully",
      icon: "success",
    });
  }

  //if (!e.target.closest("#log-meal-btn")) return;
});

function getEmbedUrl(youtubeUrl) {
  if (!youtubeUrl) return "";

  const videoId = youtubeUrl.split("v=")[1]?.split("&")[0];
  return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
}
/*------------------------------------Button grid ------------------------------------------------ */

function gridDesign() {
  recipeSection.classList.remove("grid-cols-2");
  recipeSection.classList.add("grid-cols-4");
  gridOrList = "grid-cols-4";
}

function listDesign() {
  recipeSection.classList.add("grid-cols-2");
  recipeSection.classList.remove("grid-cols-4");
  gridOrList = "grid-cols-2";
}

gridBtn.addEventListener("click", gridDesign);

listBtn.addEventListener("click", listDesign);

/*------------------------------------Sidebar section ------------------------------------------------ */

sidebar.addEventListener("click", function (eInfo) {
  let navBar = document.querySelectorAll("nav a");
  if (eInfo.target.closest("a") != null) {
    for (let i = 0; i < navBar.length; i++) {
      navBar[i].classList.remove("text-emerald-700");
      navBar[i].classList.remove("bg-emerald-50");
      navBar[i].classList.add("text-gray-600");
      navBar[i].classList.add("hover:bg-gray-50");
    }
    navBarPagesRoute(eInfo);
  }
});

async function navBarPagesRoute(eInfo) {
  let selectedTab = eInfo.target.closest("a").dataset.section;
  eInfo.target.closest("a").classList.add("text-emerald-700");
  eInfo.target.closest("a").classList.add("bg-emerald-50");
  eInfo.target.closest("a").classList.remove("text-gray-600");
  eInfo.target.closest("a").classList.remove("hover:bg-gray-50");
  for (let i = 0; i < mainContentId.length; i++) {
    document.getElementById(mainContentId[i]).classList.add("hidden");
  }
  document.getElementById("header").classList.remove("hidden");

  if (selectedTab == "Meals") {
    document
      .getElementById("search-filters-section")
      .classList.remove("hidden");
    document
      .getElementById("meal-categories-section")
      .classList.remove("hidden");
    document.getElementById("all-recipes-section").classList.remove("hidden");
    //document.getElementById("meal-details").classList.remove("hidden");
    document.querySelector("#header h1").innerHTML = `Meals & Recipes`;
    document.querySelector("#header p").innerHTML =
      `Discover delicious and nutritious recipes tailored for you`;
  } else if (selectedTab == "Product-Scanner") {
    document.getElementById("products-section").classList.remove("hidden");
    document.querySelector("#header h1").innerHTML = `Product Scanner`;
    document.querySelector("#header p").innerHTML =
      `Search packaged foods by name or barcode`;

    const categories = await getPRoductCategories();
    renderCategories(categories);
  } else if (selectedTab == "Food-Log") {
    document.getElementById("foodlog-section").classList.remove("hidden");
    document.querySelector("#header h1").innerHTML = `Food Log`;
    document.querySelector("#header p").innerHTML =
      `Track your daily nutrition and food intake`;

    let storedLog =
      JSON.parse(localStorage.getItem("nutriplan_daily_log")) || {};

    if (!storedLog[dateToday]) {
      totalCalories.innerHTML = 0;
      totalProtein.innerHTML =0;
      totalFat.innerHTML = 0;
      totalCarbs.innerHTML =0;
    } else if (storedLog[dateToday]) {
      const todayLog = storedLog[dateToday];

       totalCalories.innerHTML = todayLog.totalCalories;
       totalProtein.innerHTML = todayLog.totalProtein;
       totalFat.innerHTML = todayLog.totalFat;
       totalCarbs.innerHTML = todayLog.totalCarbs;
      console.log(todayLog);
      let countMeal=todayLog.meals;


      for (let  i=1; i<countMeal.length;i++){
        console.log(logedMealDesign(todayLog, i));
        logeedMealConatiner.innerHTML += logedMealDesign(todayLog, i);
      }
    }
  }
}

function getTodayKey() {
  return new Date().toISOString().split("T")[0];
}


 function logedMealDesign(mealData, index){
  return `
    <div class="space-y-3 max-h-96 overflow-y-auto">
                
                    <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
                        <div class="flex items-center gap-4">
                            <img src=${mealData.meals[index].thumbnail} alt=${mealData.meals[index].name} class="w-14 h-14 rounded-xl object-cover">
                            <div>
                                <p class="font-semibold text-gray-900">${mealData.meals[index].name}</p>
                                <p class="text-sm text-gray-500">
                                    1 serving
                                    <span class="mx-1">•</span>
                                    <span class="text-emerald-600">Recipe</span>
                                </p>
                                <p class="text-xs text-gray-400 mt-1">3:34 PM</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-4">
                            <div class="text-right">
                                <p class="text-lg font-bold text-emerald-600">${
                                  mealData.meals[index].nutrition.calories +
                                  mealData.meals[index].nutrition.carbs +
                                  mealData.meals[index].nutrition.fat +
                                  mealData.meals[index].nutrition.protein
                                }</p>
                                <p class="text-xs text-gray-500">kcal</p>
                            </div>
                            <div class="hidden md:flex gap-2 text-xs text-gray-500">
                                <span class="px-2 py-1 bg-blue-50 rounded">${mealData.meals[index].nutrition.protein}g P</span>
                                <span class="px-2 py-1 bg-amber-50 rounded">${mealData.meals[index].nutrition.calories} C</span>
                                <span class="px-2 py-1 bg-purple-50 rounded">${mealData.meals[index].nutrition.fat}g F</span>
                            </div>
                            <button id ="remove-foodlog" class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2" data-index="0"
                            data-id=${mealData.meals[index].mealId}>
                                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash-can" data-prefix="fas" data-icon="trash-can" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"></path></svg></i>
                            </button>
                        </div>
                    </div>
                
                </div>`;
}
