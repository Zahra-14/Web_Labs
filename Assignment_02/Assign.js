function isValid(cardNumber) {
    cardNumber = cardNumber.toString().replace(/\D/g, "");
    let sum = 0;
    let doubleDigit = false;
    
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber[i]);
        
        if (doubleDigit) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        doubleDigit = !doubleDigit;
    }
    
    return sum % 10 === 0;
}

function validateCard() {
    const cardNumber = document.getElementById("cardNumber").value;
    const result = document.getElementById("result");
    
    if (isValid(cardNumber)) {
        result.textContent = "Valid Credit Card Number";
        result.style.color = "green";
    } else {
        result.textContent = "Invalid Credit Card Number";
        result.style.color = "red";
    }
}
