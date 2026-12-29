// Welcome Message
const welcomeMessage = document.getElementById("welcomeMessage");
const welcomeClose = document.getElementById("welcomeClose");

if (welcomeMessage){
// if (welcomeMessage && !sessionStorage.getItem("welcomeShown")) {

//     sessionStorage.setItem("welcomeShown", "true");

    setTimeout(() => {
        welcomeMessage.classList.add("show");
    }, 300);

    setTimeout(() => {
        welcomeMessage.classList.remove("show");
    }, 2300);

    if (welcomeClose) {
        welcomeClose.addEventListener("click", () => {
            welcomeMessage.classList.remove("show");
        });
    }
}

// Create for message with toast by using SWEET ALERT plugins
function showToastMessage(msgType,message){
    Swal.fire(
        {
            title: message,
            icon:msgType,
            showConfirmButton:false,
            toast:true,
            position:'top-end',
            timer:2000,
            timerProgressBar:true
        }
    );
}

// Show the total item in shopping basket on Badge
const badgeEl=document.getElementById("shopCartBadge");
function updateBadgeUI(){
    let basketItems=[];
    const localItems=localStorage.getItem("acm_fewd");
    if(localItems){
        basketItems=JSON.parse(localItems);
    }
    let totalItems=0;
    for(const cartItem of basketItems)
        totalItems=totalItems+cartItem.quantity;
    badgeEl.textContent=totalItems;  //<span> xxx </span>
}
updateBadgeUI();

