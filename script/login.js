console.log("login functionalty comming")

document.getElementById('btn-login').addEventListener("click", function(){
    const numberInput = document.getElementById('input-phnNumber');
    const contactNumber = numberInput.value;
    console.log(contactNumber)

    const inputPin = document.getElementById('input-pin');
    const pinNumber = inputPin.value;
    console.log(pinNumber)


    if(contactNumber=='01234567890' && pinNumber=='1234'){
        alert("login Success");

        window.location.assign('./home.html')
    }
    else{
        alert('Login Failed')
        return;
    }
})