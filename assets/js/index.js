let login_div = document.getElementById('login-div');
let success_div = document.getElementById('success');

let email = document.getElementById('email');
let err_label = document.getElementById('error-label')
let subscribe = document.getElementById('submit');


function submit(){
    if(email.value == ""){
        email.classList.add("error")
        err_label.innerText= "Valid email required";
    }
    else if(!email.value.includes("@") || !email.value.includes(".") || email.value.length < 3){
        email.classList.add("error")
        err_label.innerText= "Valid email required ";
    }
    else{
    subscribe.innerText = "Subscribing...";
        setTimeout(() => {
      subscribe.innerText = "Subscribed";
        }, 500);   
    setTimeout(() => {
        login_div.classList.add("none");
        login_div.classList.remove("flex");
        success_div.classList.remove("none");
        success_div.classList.add("block");
    }, 1000);
    }
}
