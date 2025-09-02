document.getElementById('logIn').addEventListener('click',function(e){
    e.preventDefault()
    const mobileNumber = 8801601334898;
    const pin = 1004;

    const mobileNumberValue = document.getElementById('number').value;
    const mobileNumberValueConvert = parseInt(mobileNumberValue);

    const pinNumber = document.getElementById('pin').value;
    const pinNumberConverted = parseInt(pinNumber);

    if (mobileNumber === mobileNumberValueConvert && pin === pinNumberConverted){
        
        window.location.href="../HTML/2nd.html"
    
    }
    else{
        alert("Error")
    }
    document.getElementById("log-form").reset();
})

