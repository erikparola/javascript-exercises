const sumAll = function(num1, num2) {
    let sum = 0
    if (num1 > num2) {
    let temp = 0
    temp = num1
    num1 = num2
    num2 = temp
    }
            if (num1 < 0 || num2 < 0)
            return "ERROR"
        if (!Number.isInteger(num1) || !Number.isInteger(num2))
            return "ERROR"
    for (let i = num1; i <= num2; i++){
    
    sum = sum + i

}
    return sum



};
console.log(sumAll(1, 4))
// Do not edit below this line
module.exports = sumAll;