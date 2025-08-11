function formValidation(){
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const nameRegex = /^[A-Za-z ]{2,30}$/ ;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ ;
    const messageRegex = /^.{5,200}$/;

    if(!nameRegex.test(name)){
        alert("Enter a valid name.");
        return false;
    }

     if(!emailRegex.test(email)){
        alert("Enter a valid email.")
        return false;
    }

     if(!messageRegex.test(message)){
        alert("Message must be 5-200 characters.")
        return false;
    }
    return true;
}