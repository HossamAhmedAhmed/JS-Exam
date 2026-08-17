/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */


let loading =document.getElementById('app-loading-overlay');

setTimeout(function(){
    
    loading.classList.add('loading'); 
}, 2000);


let myRecipes= [];
let category =[];

let searchInput =document.getElementById('search-input');

searchInput.addEventListener('input',function(){
    myRequest(`meals/search?q=${searchInput.value}&page=1&limit=25`)
})




function myRequest(meal){
    let http = new XMLHttpRequest();
    http.open('get',`https://nutriplan-api.vercel.app/api/${meal}`);
    http.send();
    http.responseType='json';

    http.addEventListener('load',function(){
        if(http.status >=200 && http.status < 300){
            myRecipes = http.response.results;
            // console.log(http.response.results);
            displayRecipes();
        }
    })
}

myRequest('meals/random?count=25')
// https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25

function displayRecipes(){
    let box =``;
    for(let i = 0  ; i < myRecipes.length  ; i++){
        box +=`    <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="52772"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${myRecipes[i].thumbnail}"
                  alt="${myRecipes[i].category}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${myRecipes[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${myRecipes[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${myRecipes[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${myRecipes[i].instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                     ${myRecipes[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${myRecipes[i].area}
                  </span>
                </div>
              </div>
            </div>`
            document.getElementById('recipes-count').innerHTML=`Showing ${i+1} recipes`;
    }

    document.getElementById('recipes-grid').innerHTML= box;
}








let parentCategory=document.getElementById('categories-grid');


function categoryBtn(){
    let http = new XMLHttpRequest();
        http.open('get',`https://nutriplan-api.vercel.app/api/meals/categories`);
        http.send();
        http.responseType='json';
        http.addEventListener('load',function(){
            if(http.status >=200 && http.status < 300){
               
                category = http.response.results;
                console.log(category);
                displayCategory()
            }
        })
        
    }
    
    categoryBtn()



function displayCategory(){
    let box=``;

    for(let i = 0 ; i < category.length   ; i++){
        box +=`<div
              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${category[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900 textCategory">${category[i].name}</h3>
                </div>
              </div>
            </div>
       `
    }

    parentCategory.innerHTML=box;

}


parentCategory.addEventListener('click',function(e){
        let card = e.target.closest('.category-card');

    
    if (card) {
        
        let categoryName = card.dataset.category; 
        
        myRequest(`meals/search?q=${categoryName}&page=1&limit=25`);
    }
    
})