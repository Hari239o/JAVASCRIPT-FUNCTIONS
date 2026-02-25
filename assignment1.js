function checkPassword(password){
    if(password.length <6){
        return "Password is too short";
    }
    else if(password.length < 10){
        return "Medium";
    }
    else{
        return "Strong";
    }
}
    console.log(checkPassword("abc")); // Output: Password is too short
    console.log(checkPassword("abcdef")); // Output: Medium
    console.log(checkPassword("abcdefghij")); // Output: Strong
