// refere for toggle element
const toggleEle=document.getElementById("shopBillToggle");
const priceEle=document.querySelectorAll(".shop-price");
const periodEle=document.querySelectorAll(".shop-period");
const oldEle=document.querySelectorAll(".shop-old-price");
toggleEle.addEventListener("change",function(){
    // alert("You click switch button:"+this.checked);
    const yearlyCheck=this.checked;
    priceEle.forEach(priceCard=>{
        if(yearlyCheck)
            priceCard.textContent=priceCard.dataset.yearly;
        else
            priceCard.textContent=priceCard.dataset.monthly;
    });
    periodEle.forEach(periodCard=>{
        periodCard.textContent=yearlyCheck ? "/year" : "/month";
    })
    oldEle.forEach(oldCard=>{
        if(yearlyCheck)
            oldCard.classList.remove("d-none");
        else
            oldCard.classList.add("d-none");
    })
});

const modalEle=document.getElementById("shopPlanModal");
const modalDialog=new bootstrap.Modal(modalEle);
const titleEle=document.getElementById("shopModalTitle");
const msgEle=document.getElementById("shopModalMessage");
const btnEle=document.querySelectorAll(".shop-price-btn");
btnEle.forEach(btn=>{
    btn.addEventListener("click",function(){
        const planName=this.dataset.plan;

        // switch button status checked(true=Yearly,false=Monthly)
        const planType=toggleEle.checked;
        const planTypeVal=planType?"Yearly":"Monthly";

        const planPrice=this.parentElement.querySelector(".shop-price").textContent;

        // alert("you click "+planName+":"+planPrice+":"+planTypeVal);
        // message box show the complete [pure js,bootstrap,plugin]
        titleEle.textContent="Subscription Plan - "+planName;
        msgEle.textContent="Your subscription is completed.\n"+
                "Plan price = $"+planPrice+" for "+planTypeVal;
        modalDialog.show();
    });
});