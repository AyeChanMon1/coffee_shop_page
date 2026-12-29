AOS.init(); //AOS plugin Initiazer

// Product data
const products = [
    {
        id: 13,
        name: "French Press",
        category: "Coffee Brewers",
        price: 25000,
        desc: "A classic coffee maker that produces rich and full-bodied coffee.",
        tooltip: "Add ground coffee and hot water, wait for a few minutes, then press the filter down slowly.",
        image: "images/equipment_01.jpg"
    },
    { id: 14, name: "Gooseneck Kettle", category: "Kettles", price: 35000, desc: "A precision kettle designed for controlled and steady water pouring.", tooltip: "Its narrow curved spout helps control water flow when making pour-over coffee.", image: "images/equipment_02.jpg"},
    { id: 15, name: "Hand Grinder", category: "Coffee Grinders", price: 30000, desc: "A manual coffee grinder for freshly ground coffee beans.", tooltip: "Add coffee beans and turn the handle to grind them to your preferred size.", image: "images/equipment_03.jpg"},
    { id: 16, name: "Espresso Machine", category: "Espresso Machines", price: 250000, desc: "A coffee machine that brews rich espresso using pressurised hot water.", tooltip: "Fill the water tank, add ground coffee to the portafilter and brew your espresso.", image: "images/equipment_04.jpg"},
    { id: 17, name: "Pour-over Dripper", category: "Coffee Brewers", price: 18000, desc: "A simple brewing tool for making smooth and flavourful filter coffee.", tooltip: "Place a paper filter inside, add ground coffee and slowly pour hot water over it.", image: "images/equipment_05.jpg"},
    { id: 18, name: "Coffee Server", category: "Coffee Accessories", price: 22000, desc: "A glass server designed to collect and serve freshly brewed coffee.", tooltip: "Place it underneath your dripper to collect freshly brewed coffee.", image: "images/equipment_06.jpg"},
    { id: 19, name: "Digital Coffee Scale", category: "Coffee Accessories", price: 28000, desc: "A digital scale that measures coffee beans and water accurately.", tooltip: "Place your coffee or brewing equipment on the scale to measure the correct amount.", image: "images/equipment_07.jpg"},
    { id: 20, name: "Milk Frother", category: "Coffee Accessories", price: 20000, desc: "A handy tool for creating smooth and creamy milk foam.", tooltip: "Place the frother into warm milk and switch it on to create foam for your coffee.", image: "images/equipment_08.jpg"},
    { id: 21, name: "AeroPress", category: "Coffee Brewers", price: 45000, desc: "A portable coffee brewer that makes smooth coffee quickly and easily.", tooltip: "Add coffee and hot water, stir, then press the plunger to brew your coffee.", image: "images/equipment_09.jpg"},
    { id: 22, name: "Moka Pot", category: "Coffee Brewers", price: 35000, desc: "A stovetop coffee maker that produces strong and concentrated coffee.", tooltip: "Add water to the bottom chamber and ground coffee to the filter basket before heating.", image: "images/equipment_10.jpg"},
    { id: 23, name: "Coffee Tamper", category: "Coffee Accessories", price: 15000, desc: "A useful espresso tool for pressing ground coffee evenly into a portafilter.", tooltip: "Press the ground coffee evenly before inserting the portafilter into the espresso machine.", image: "images/equipment_11.jpg"},
    { id: 24, name: "Coffee Storage Jar", category: "Coffee Storage", price: 18000, desc: "An airtight storage jar that helps keep coffee beans fresh.", tooltip: "Store coffee beans inside and close the lid tightly to protect them from air and moisture.", image: "images/equipment_12.jpg"}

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
    const catList = [
    "All","Coffee Brewers","Kettles","Coffee Grinders","Espresso Machines","Coffee Accessories","Coffee Storage"];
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

