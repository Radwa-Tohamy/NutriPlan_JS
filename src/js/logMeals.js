const formatterDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
});
document.getElementById("foodlog-date").innerHTML = formatterDate.format(
  new Date(),
);
  let logeedMealConatiner = document.getElementById("logged-items-list");

let dateToday = getTodayKey();
let totalCalories = document.getElementById("Calories-Total");
let totalProtein = document.getElementById("Protein-total");
let totalFat = document.getElementById("Fat-Total");
let totalCarbs = document.getElementById("Carbs-Total");
let clearAll = document.getElementById("clear-foodlog");
function getTodayKey() {
  return new Date().toISOString().split("T")[0];
}
let SavedMeal = {};

let storedLog = JSON.parse(localStorage.getItem("nutriplan_daily_log")) || {};

let removeMeal = document.getElementById("remove-foodlog");

document.addEventListener("click", function (eInfo) {
  if (eInfo.target.closest("#remove-foodlog")) {
    console.log(eInfo.target.closest("#remove-foodlog").dataset.id);
    console.log(eInfo.target.closest("#remove-foodlog").dataset.index);
    let mealId = eInfo.target.closest("#remove-foodlog").dataset.id;
storedLog = JSON.parse(localStorage.getItem("nutriplan_daily_log")) || {};
    SavedMeal = storedLog;

    if (!storedLog[dateToday]) return;

    let dayLog = storedLog[dateToday];

    const removedMeal = dayLog.meals.find((meal) => meal.mealId == mealId);

    if (!removedMeal) return;

    dayLog.meals = dayLog.meals.filter((meal) => meal.mealId !== mealId);

    dayLog.totalCalories = 0;
    dayLog.totalProtein = 0;
    dayLog.totalCarbs = 0;
    dayLog.totalFat = 0;

    dayLog.meals
      .filter((meal) => meal.mealId)
      .forEach((meal) => {
        dayLog.totalCalories += Number(meal.nutrition?.calories) || 0;
        dayLog.totalProtein += Number(meal.nutrition?.protein) || 0;
        dayLog.totalCarbs += Number(meal.nutrition?.carbs) || 0;
        dayLog.totalFat += Number(meal.nutrition?.fat) || 0;
      });
    storedLog[dateToday] = dayLog;
    localStorage.setItem("nutriplan_daily_log", JSON.stringify(storedLog));
    refreshData();
  }
});

function refreshData() {
  let storedLog = JSON.parse(localStorage.getItem("nutriplan_daily_log")) || {};

  logeedMealConatiner.innerHTML = "";

  if (!storedLog[dateToday]) {
    totalCalories.innerHTML = 0;
    totalProtein.innerHTML = 0;
    totalFat.innerHTML = 0;
    totalCarbs.innerHTML = 0;

    logeedMealConatiner.innerHTML ="";
    

  } else if (storedLog[dateToday]) {
    const todayLog = storedLog[dateToday];

    totalCalories.innerHTML = todayLog.totalCalories;
    totalProtein.innerHTML = todayLog.totalProtein;
    totalFat.innerHTML = todayLog.totalFat;
    totalCarbs.innerHTML = todayLog.totalCarbs;
    console.log(todayLog);
    let countMeal = todayLog.meals;

    for (let i = 1; i < countMeal.length; i++) {
      console.log(logedMealDesign(todayLog, i));
      logeedMealConatiner.innerHTML += logedMealDesign(todayLog, i);
    }
  }
}

function logedMealDesign(mealData, index) {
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

clearAll.addEventListener("click", function (){
    clearTodayLog(dateToday);

})
function clearTodayLog(dateToday, localStorageKey = "nutriplan_daily_log") {
  let storedLog = JSON.parse(localStorage.getItem(localStorageKey)) || {};

  if (!storedLog[dateToday]) {
    Swal.fire("No Data", "No meals logged for today", "info");
    return;
  }

  Swal.fire({
    title: "Are you sure?",
    text: "All meals for today will be deleted!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete all",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (!result.isConfirmed) return;

    delete storedLog[dateToday];

    localStorage.setItem(localStorageKey, JSON.stringify(storedLog));

    totalCalories.innerHTML = 0;
    totalProtein.innerHTML = 0;
    totalCarbs.innerHTML = 0;
    totalFat.innerHTML = 0;
    logeedMealConatiner.innerHTML = "";

    Swal.fire("Deleted!", "Today's log has been cleared.", "success");
      //  refreshData();

  });
}
