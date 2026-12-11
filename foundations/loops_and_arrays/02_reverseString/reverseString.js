const reverseString = function(string) {
    let contrario = ""
    for (let i = string.length -1; i >= 0; i--){
        contrario = contrario + string[i]
    }
    return contrario

}
console.log(reverseString("hello there"))
;

// Do not edit below this line
module.exports = reverseString;
