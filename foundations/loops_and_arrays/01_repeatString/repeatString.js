const repeatString = function(string, num) {
    let stringa = ""
    for (let i = 0; i < num; i++) {
        stringa = stringa + string

}
        if (num <0)
return "ERROR"
        
return stringa



};
console.log(repeatString("hey", 3))

// Do not edit below this line
module.exports = repeatString;
