function handle(event){
    event.preventDefault();

    let first = document.getElementById("fnam").value.trim();
    let last  = document.getElementById("lnam").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let pass1 = document.getElementById("pass1").value.trim();
    let pass2 = document.getElementById("pass2").value.trim();
    

    let gender = document.querySelector("input[name='sex']:checked");

    if(first === "" || last === ""){
        alert("Enter full name");
        return;
    }
    if(first.length < 3 || last.length < 3){
        alert("Name must be at least 3 characters");
        return;
    }
    if(mobile === ""){
        alert("Enter your mobile number");
        return;
    }
    if (mobile.length !== 10){
        alert("Mobile number must be 10 digits")
    }
    if(pass1 === "" && pass2 === ""){
        alert("Enter password");
        return;
    }
    if(!pass1.includes("@") && !pass1.includes("#") && !pass1.includes("$") &&
       !pass1.includes("*") && !pass1.includes("%"))
       {
        alert("Password must contain at least one special character (@,#,$,*,%)");
        return;
    }
    if(!gender){
        alert("Select your gender");
        return;
    }
    alert("Form Submitted Successfully!");
}
