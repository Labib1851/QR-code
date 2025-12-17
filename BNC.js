// const obj1 = {}
// const obj2 = {name: 'BNP '}
// const obj3 = {name: 'NCP'}

// obj1[obj2] = {name: 'IAB'}
// obj1[obj3] = {name: 'BJI'}

// console.log(obj1[obj2]);
 
// const obj2 = {
//     num: 'sadulla',
//     number: 33
// }
// const obj3 = {num: 'gulla'}

 
// obj2['num'] = {num:'kuldam'}
// console.log(obj2.num)
 

// function expect(val) {
//     return {
//         toBe: function (otherVal) {
//             if (val === otherVal) {
//                 return true;
//             } else {
//                 throw new Error("Not Equal");
//             }
//         },
//         notToBe: function (otherVal) {
//             if (val !== otherVal) {
//                 return true;
//             } else {
//                 throw new Error("Equal");
//             }
//         }
//     };
// }

 

// const price = [20,30,34,10,22];
// let i = 0;
// let sum = 0;
// while(i<price.length){
//     sum = sum + price[i];
//     i++;
// }
// console.log('total price:', sum)





// const fun = (arr,fn) => {
//     const set = [] 
//     for(let i = 0; i < arr.length;i++){
//         set.push(fn(arr[i],i))
//     }
//     return set
// }

// const arr1 = [1,2,3]
// const plusOne = (n) => n +1
// console.log(fun(arr1,plusOne))


function customMap(arr, fn) {
    const returnedArray = [];
    
    for (let i = 0; i < arr.length; i++) {
        returnedArray.push(fn(arr[i], i));
    }
    
    return returnedArray;
}

// Example 1: Add 1 to each element
const arr1 = [1, 2, 3];
const plusOne = (n) => n + 1;
console.log("Example 1:", customMap(arr1, plusOne)); 