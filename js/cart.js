const catListEle = document.getElementById("shopCartList");
const grandEle = document.getElementById("shopCartGrandTotal");
const summaryEle = document.getElementById("shopCartSummary");

function prepareItemsInCart() {
    // Step: get the string value from Local Storage in Browser by using key
    let itemsInCart = localStorage.getItem("acm_fewd");

    // Step2: convert the string value into array object by using JSON.parse
    itemsInCart = JSON.parse(itemsInCart) || [];

    // Step: prepare cart list container initial
    if(itemsInCart.length==0){
        catListEle.innerHTML = `
            <div class='shop-cart-empty'>
                Your cart is empty
            </div>
            `;
        summaryEle.style.display='none';
        grandEle.innerText='MMK0';
        return;
    }

    summaryEle.style.display='block';
    catListEle.innerHTML="";

    let grandTotal=0;
    // Step: iterate each item in Basket
    itemsInCart.forEach(item => {
        grandTotal=grandTotal+(item.quantity*item.price);
        const itemEle = document.createElement("div"); //<div>---</div>
        itemEle.className = "shop-cart"; //<div class="shop-cart">
        itemEle.innerHTML = `
            <!-- Top Row: Buy Item Image: Title -->
            <div class="shop-cart-top-row">
                <img src="${item.image}" alt="${item.name}"
                    class="shop-cart-item-image">
                <div class="shop-cart-item-details">
                <h2 class="shop-cart-item-name">
                    ${item.name}
                </h2>
                <span class="shop-cart-item-price">
                    MMK${item.price.toLocaleString()} each
                </span>
                </div>
            </div>

            <!-- Bottom Row: -->
            <div class="shop-cart-bottom-row">
                <!--qty control box-->
                <div class="shop-cart-qty-control">
                    <button class="qty-btn"
                        onclick="updateQty(${item.id},-1)">
                        -
                    </button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn"
                        onclick="updateQty(${item.id},+1)">
                        +
                    </button>
                </div>

                <!--sub total control box-->
                <div class="shop-cart-subtotal-container">
                    <span class="shop-cart-subtotal">
                        MMK${(item.quantity * item.price).toLocaleString()}
                    </span>
                    <button class="shop-cart-item-remove"
                        onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;
        catListEle.appendChild(itemEle);
    });
    // <strong> $0 </strong>
    grandEle.innerText=`MMK${grandTotal.toLocaleString()}`;
}
prepareItemsInCart();
function updateQty(pid,changeQty) {
    // get items in localstorage or if not exist --> empty
    let itemsInCart=JSON.parse(localStorage.getItem("acm_fewd")) || [];

    // get item by parimeter id
    let updateItem=itemsInCart.find(i=> i.id===pid); //find

    if(updateItem){
        updateItem.quantity=updateItem.quantity+changeQty;
        if(updateItem.quantity<=0){
            itemsInCart=itemsInCart.filter(i=> i.id!=pid); //remove
        }
    }
    localStorage.setItem("acm_fewd",JSON.stringify(itemsInCart));
    updateBadgeUI();
    prepareItemsInCart();

    /*
    let updateItem1;
    for(i of itemsInCart){
        if(i.id===pid){
            updateItem1=i;
            break;
        }
    }*/

}

function removeItem(pid){
    let itemsInCart=JSON.parse(localStorage.getItem("acm_fewd")) || [];
    itemsInCart=itemsInCart.filter(i=> i.id !=pid);
    localStorage.setItem("acm_fewd",JSON.stringify(itemsInCart));
    updateBadgeUI();
    prepareItemsInCart();
}

document.getElementById("shopCartClearAll").addEventListener("click",()=>{
    // alert("Do u remove all click");
    // remove all items at localstorage
    localStorage.removeItem('acm_fewd');

    // UI_Update1) --> no of item in basket icon
    updateBadgeUI(); //--> function in script.js to

    // UI_Update2) --> cart list refresh
    prepareItemsInCart();

    // UI_Dispaly3) --> Remove Success by Sweet alert
    showToastMessage('success','Your Cart is cleared completely!!');

});

const successEle=document.getElementById("shopCartSuccess");
document.getElementById("shopCartCheckout").addEventListener("click",()=>{
    successEle.style.display="flex";
});
document.getElementById("shopCartContinue").addEventListener("click",()=>{
    localStorage.removeItem("acm_fewd");
    updateBadgeUI();
    prepareItemsInCart();
    successEle.style.display="none";
})