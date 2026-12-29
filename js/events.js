const regModalEle=document.getElementById("shopRegisterModal");
const regModal=new bootstrap.Modal(regModalEle);
// text box 3 declaration
const firstEle=document.getElementById("shopFirstName");
const lastEle=document.getElementById("shopLastName");
const emailEle=document.getElementById("shopEmail");

// error label 3 declaration
const firstErrEle=document.getElementById("shopFirstNameErr");
const lastErrEle=document.getElementById("shopLastNameErr");
const emailErrEle=document.getElementById("shopEmailErr");

const regFormEle=document.getElementById("shopRegisterForm");
// function for clear input and error
function clearErrors(){
    firstErrEle.textContent="";
    lastErrEle.textContent="";
    emailErrEle.textContent="";

    firstEle.classList.remove("invalid");
    lastEle.classList.remove("invalid");
    emailEle.classList.remove("invalid");
}


// all register buttons in each event card
const regBtnsEle=document.querySelectorAll(".shop-register-btn");
// one register button by one
regBtnsEle.forEach(button=>{
    // add click listener to each button
    button.addEventListener("click",function(){
        // clear old error at form
        regFormEle.reset();
        clearErrors();

        // get the value at data-event at button
        const strEventName=this.dataset.event;
        // show the value at text box in the form
        document.getElementById("shopEventName").value=strEventName;


        regModal.show();
    });
});

regFormEle.addEventListener("submit",function(e){
    // prevent from submission
    e.preventDefault();

    // clear old errors
    clearErrors();

    // to control the error for first name,last name and email
    let isValid=true; //true=no error. flase=error

    // get the value from first,last,email from UI 
    const strFname=firstEle.value.trim();
    const strLname=lastEle.value.trim();
    const strEmail=emailEle.value.trim();
    const strEventName=document.getElementById("shopEventName").value;

    if(strFname===""){
        firstErrEle.textContent="Please enter your first name";
        firstEle.classList.add("invalid");
        isValid=false;
    }else if(strFname.length<2){
        firstErrEle.textContent="First name must be at least 2 characters";
        firstEle.classList.add("invalid");
        isValid=false;
    }

    if(strLname===""){
        lastErrEle.textContent="Please enter your last name";
        lastEle.classList.add("invalid");
        isValid=false;
    }

    if(strEmail===""){
        emailErrEle.textContent="Please enter your email";
        emailEle.classList.add("invalid");
        isValid=false;
    }else{
        const emailPattern=/^[a-zA-Z0-9._]+@[a-zA-Z0-9._]+\.[a-zA-Z]{3,}$/;
        if(!emailPattern.test(strEmail)){
            emailErrEle.textContent="Email is invalid format";
            emailEle.classList.add("invalid");
            isValid=false;
        }
    }
    if(!isValid) return; //when found one error --> stop in here

    // no error
    // send email
    const organizerEmail="organizer@example.com";
    const subject="Event Registration -"+strEventName;
    const body=
        "Hello Organizer,\n\n"+
        "I would like to register for your event.\n\n"+
        "Event Name: "+strEventName+"\n"+
        "Name: "+strFname+" "+strLname+"\n"+
        "Email: "+strEmail+"\n\n"+
        "Thank You.";
    const mailtoLink=
        "mailto:"+organizerEmail+
        "?subject="+encodeURIComponent(subject)+
        "&body="+encodeURIComponent(body);
    window.location.href=mailtoLink;

    // close the dialog box after 1 sec
    setTimeout(()=>{regModal.hide();},1000);
});