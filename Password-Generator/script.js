const generatePassword = ()=>{
    const passwordLength = document.getElementById("input").value
    const charSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()~-_?/+="
    let password = ''
    for(let i = 0; i<passwordLength; i++){
        const randomNumber = Math.round(Math.random() * charSet.length);
        const randomChar = charSet[randomNumber];
        console.log(randomChar);
        password += randomChar
       
    }
     document.getElementById("random").innerText = password
    
}
