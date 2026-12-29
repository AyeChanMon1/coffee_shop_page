AOS.init(); //AOS plugin Initiazer

// Product data
const products = [
    {
        id: 1,
        name: "Spanish Latte",
        category: "Latte",
        price: 6500,
        desc: "Rich espresso blended with creamy milk and sweetened condensed milk.",
        tooltip: "A smooth and creamy coffee with a sweet taste.",
        image: "images/coffee_01.jpg"
    },
    { id: 2, name: "Caramel Macchiato", category: "Espresso", price: 7000, desc: "Espresso blended with milk and caramel flavour.", tooltip: "Enjoy a rich coffee taste with caramel sweetness.", image: "images/coffee_02.jpg" },
    { id: 3, name: "Vanilla Latte", category: "Latte", price: 6500, desc: "Espresso combined with steamed milk and vanilla flavour.", tooltip: "A smooth latte with a delicate vanilla aroma.", image: "images/coffee_03.jpg" },
    { id: 4, name: "Iced Mocha", category: "Mocha", price: 7000, desc: "Espresso, chocolate and cold milk served over ice.", tooltip: "A refreshing combination of coffee and chocolate.", image: "images/coffee_04.jpg" },
    { id: 5, name: "Iced Americano", category: "Americano", price: 4500, desc: "Espresso diluted with cold water and served over ice.", tooltip: "A refreshing coffee with a strong coffee flavour.", image: "images/coffee_05.jpg" },
    { id: 6, name: "Iced Cappuccino", category: "Cappuccino", price: 6500, desc: "Espresso and chilled milk topped with a light milk foam.", tooltip: "A refreshing cappuccino with a creamy foam.", image: "images/coffee_06.jpg" },
    { id: 7, name: "Hazelnut Latte", category: "Latte", price: 7000, desc: "Espresso, steamed milk and hazelnut flavour.", tooltip: "A creamy latte with a nutty aroma.", image: "images/coffee_07.jpg" },
    { id: 8, name: "White Chocolate Latte", category: "Latte", price: 7500, desc: "Espresso blended with milk and white chocolate.", tooltip: "A sweet and creamy coffee with white chocolate.", image: "images/coffee_08.jpg" },
    { id: 9, name: "Matcha Latte", category: "Matcha", price: 6500, desc: "Japanese matcha blended with creamy milk.", tooltip: "Enjoy the smooth taste of matcha and milk.", image: "images/coffee_09.jpg" },
    { id: 10, name: "Strawberry Matcha", category: "Matcha", price: 7500, desc: "Matcha, milk and sweet strawberry flavour layered together.", tooltip: "A delicious combination of strawberry and matcha.", image: "images/coffee_10.jpg" },
    { id: 11, name: "Chocolate Latte", category: "Mocha", price: 7000, desc: "Espresso blended with chocolate and steamed milk.", tooltip: "A rich chocolate coffee with a creamy texture.", image: "images/coffee_11.jpg" },
    { id: 12, name: "Brown Sugar Latte", category: "Latte", price: 7000, desc: "Espresso blended with milk and brown sugar.", tooltip: "A smooth latte with a rich brown sugar sweetness.", image: "images/coffee_12.jpg" }

];
// Declare Html elements
const prodEle = document.getElementById("shopProductContainer");
const notFoundEle=document.getElementById("shopSearchNotFound");
const catEle =document.getElementById("shopSearchCategory");
const searchInputEle = document.getElementById("shopSearchBox");

// Display products
function prepareProductContainer(items) {
    prodEle.innerHTML = ""; //<div> ----- </div>
    if (items.length===0){
        notFoundEle.style.display="flex";
    } else {
        notFoundEle.style.display="none"
    }
    for (const p of items) {
        const cardEle = document.createElement("article"); //<article></article>
       
        cardEle.className = "shop-product-card"; //<article class="shop-product-card">
        cardEle.setAttribute("data-aos", "fade-up");
        cardEle.setAttribute("data-aos-delay", "100");
        
        cardEle.innerHTML = `
        <div class="shop-product-image-container">
            <img src="${p.image}" alt="${p.name}" class="zoomable-img">
        </div>
        <div class="shop-product-detail-container"> 
            <div>
                <div class="shop-product-category">${p.category}</div>
                <div class=shop-product-title-container>
                    <h2 class="shop-product-name">
                        ${p.name}
                    </h2>
                    <div class="shop-product-tooltip">
                        <span class="shop-tooltip-icon">i</span>
                        <span class="shop-tooltip-text">${p.tooltip}</span>
                    </div>
                </div>
                <p class="shop-product-desc">${p.desc}</p>
            </div>
            <div>
                <div class="shop-product-price">
                    MMK ${p.price.toLocaleString()}
                </div>
                <button class="shop-product-btn-cart" 
                        onclick="addToCart(${p.id})">
                    Add to Cart
                </button>
            </div>
        </div>
        `;
        prodEle.append(cardEle);
    }
    AOS.refresh(); //AOS operation fresh
}

// Shopping Cart
let shopCartItems = [];

// for add to cart operation
function addToCart(pid) {
    // 1:original products list
    const selectProd = products.find(p => p.id === pid);
    if(!selectProd){
        return;
    }

    // get the string from local storage
    const localItems = localStorage.getItem("acm_fewd");
    if (localItems) {  //data exist
        shopCartItems = JSON.parse(localItems); //string to array
    }

    // 2:check the buy items exist or not in the shopping basket
    const existItems = shopCartItems.find(item => item.id === pid);
    if (existItems) {
        existItems.quantity += 1;  //existItems.quantity=existItems.quantity+1
    } else {
        shopCartItems.push({ ...selectProd, quantity: 1 });
    }

    localStorage.setItem( //store in client browser
        "acm_fewd",
        JSON.stringify(shopCartItems)  //convert array to string by using json

    );

    updateBadgeUI(shopCartItems);



    // alert("You click " + pid + ":::" + selectProd.name);
    showToastMessage(
        "success",  //Message type
        `Add ${selectProd.name} to shopping cart!` //message info
    );
}

// Enlarge inage by using AOIS
const modalEl = document.getElementById("shopImageModal");
const imageEl = document.getElementById("shopImageContent");
document.addEventListener("click",(e) => {
    // click prod image to enlarge
    if (e.target.classList.contains("zoomable-img")) {
        modalEl.style.display = "flex";
        imageEl.src = e.target.src;
        imageEl.alt = e.target.alt;

    }
    // click close button
    if (e.target.classList.contains("close-btn")) {
        modalEl.style.display = "none";
    }
    // click outside of the image to close
    if (e.target === modalEl){
        modalEl.style.display = "none";
    }
})
prepareProductContainer(products);  //display prods

// prepare category buttons
// const catEle = document.getElementById("shopSearchCategory");
let searchCat = "All";
function prepareCategoryContainer() {
    const catList = ["All","Latte","Americano","Mocha","Cappuccino","Espresso","Matcha"];
    // let catList = ["All"];
    // for (p of products) {
    //     if (!catList.includes(p.category))
    //         catList.push(p.category);
    // }
    catEle.innerHTML = "";
    for (const c of catList) {
        const catBtn = document.createElement("button");
        catBtn.className = `shop-search-category-btn ${c===searchCat ? "active" : ""}`;
        catBtn.textContent = c;
        catBtn.addEventListener("click",function() {
            searchCat = c;
            processSearch(); //result item update
            prepareCategoryContainer(); //category button active update
        });
        catEle.appendChild(catBtn);
    }

}
prepareCategoryContainer();

// catching when the user enter the value into searchbox 
// call the processSearch()
// const searchInputEle = document.getElementById("shopSearchBox");
searchInputEle.addEventListener('input', processSearch);

// Search by name,desc,category
function processSearch() {
    const searchValue = searchInputEle.value.toLowerCase().trim();
    // alert("U click value in search box==>"+searchValue);

    let searchItems = [];
    for (const p of products) {
        if ((p.name.toLowerCase().includes(searchValue) ||
            p.desc.toLowerCase().includes(searchValue) ||
            p.category.toLocaleLowerCase().includes(searchValue))
            &&
            (searchCat === "All" || searchCat === p.category)
        ) {
            searchItems.push(p);
        }
    }
    prepareProductContainer(searchItems);
}

