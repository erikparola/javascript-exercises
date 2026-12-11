const removeFromArray = function(array, ...values) {
    let newArray = []
    for (let i = 0; i < array.length; i++){
        if(!values.includes((array[i])))
            newArray.push(array[i])
    }
    return newArray
}
console.log (removeFromArray([1, 2, 3, 4], 3, 2));

// Do not edit below this line
module.exports = removeFromArray;
