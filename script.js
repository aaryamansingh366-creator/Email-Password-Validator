let email = document.querySelector("#email");
let password=document.querySelector("#password");
let form=document.querySelector("#signupForm");

form.addEventListener("submit" , function(dets){
    dets.preventDefault();

    document.querySelector("#emailMsg").textContent="";
    document.querySelector("#passwordMsg").textContent="";
    document.querySelector("#result").textContent="";

    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let emailans = emailRegex.test(email.value);
    let passwordans = passwordRegex.test(password.value);

    let isValid = true;

    if(!emailans){
        document.querySelector("#emailMsg").textContent="Incorrect Email";
        document.querySelector("#emailMsg").style.display = "initial";
        isValid = false;

    }

    if(!passwordans){
        document.querySelector("#passwordMsg").textContent="Incorrect Password";
        document.querySelector("#passwordMsg").style.display = "initial";
        isValid = false;
    }

    if(isValid){
        document.querySelector("#result").textContent="Everything is Correct"
    }
});