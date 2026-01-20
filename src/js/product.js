let btnSearch = document.getElementById("search-product-btn");
let productNameInput = document.getElementById("product-search-input");
let barcodeSearchbtn = document.getElementById("lookup-barcode-btn");
let barcodeInput = document.getElementById("barcode-input");

let productGrid = document.getElementById("products-grid");
let productCategory = document.getElementById("product-categories");

productCategory.addEventListener("click", function (eInfo) {
  let selectedCategory = eInfo.target.closest("button").dataset.productid;

  getProductByCategory(selectedCategory).then(renderProduct);
});

export async function getPRoductCategories() {
  let catData = await fetch(
    "https://nutriplan-api.vercel.app/api/products/categories",
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );

  let catResponse = await catData.json();
  return catResponse.results;
}

export function renderCategories(catData) {
  let categoryCartona = "";

  for (let i = 0; i < catData.length; i++) {
    categoryCartona += CategoryCard(catData[i]);
  }
  productCategory.innerHTML = "";
  productCategory.innerHTML += categoryCartona;
}

export function CategoryCard(catData) {
  return `
      <button
                class="product-category-btn px-4 py-2 bg-rose-100 text-rose-700 rounded-lg text-sm font-medium whitespace-nowrap hover:bg-rose-200 transition-all"
                data-Productid="${catData.id.split(":")[1]}"
                >
                <i class="fa-solid fa-cheese mr-1.5"></i>${catData.name}
              </button>`;
}

async function getProductByCategory(serachedCategory) {
  let getproductData = await fetch(
    `https://nutriplan-api.vercel.app/api/products/category/${serachedCategory}
`,
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );
  let productResponse = await getproductData.json();
  return productResponse.results;
}

btnSearch.addEventListener("click", function () {
  let userProductName = productNameInput.value;

  // console.log(getProductByName(userProductName));

  getProductByName(userProductName).then(renderProduct);
});

async function getProductByName(ProductName) {
  let getproductData = await fetch(
    `https://nutriplan-api.vercel.app/api/products/search?q=${ProductName}&page=1&limit=24
`,
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );
  let productResponse = await getproductData.json();
  return productResponse.results;
}

barcodeSearchbtn.addEventListener("click", function () {
  let userBarCode = barcodeInput.value;

  // console.log(getProductByName(userProductName));

  getProductByBarcode(userBarCode).then(renderProduct);
});

async function getProductByBarcode(barcode) {
  let getproductData = await fetch(
    `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`,
    {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    },
  );
  let productResponse = await getproductData.json();
  return productResponse.result;
}

function renderProduct(productDetail) {
  let prouctDeatilarray = [];
  if (Array.isArray(productDetail)) {
    prouctDeatilarray = productDetail;
  } else {
    prouctDeatilarray = [productDetail];
  }
  let productDetailCartona = "";

  for (let i = 0; i < prouctDeatilarray.length; i++) {
    productDetailCartona += productDesign(prouctDeatilarray[i]);
  }
  productGrid.innerHTML = "";
  productGrid.innerHTML += productDetailCartona;
}

function productDesign(ProductData) {
  return `  <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="7613034626844"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src=${ProductData.image}
                    alt=${ProductData.name}
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${ProductData.nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA ${ProductData.novaGroup}"
                  >
                    2
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${ProductData.brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${ProductData.name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>${ProductData.nutrients.calories}g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${ProductData.nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${ProductData.nutrients.protein}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${ProductData.nutrients.carbs}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${ProductData.nutrients.fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${ProductData.nutrients.sugar}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;
}

