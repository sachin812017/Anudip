// let arr = [1,2,3,4,5,6,7,8,9,10];
// let brr = [11,12,13,14,15,16,17,18,19,20];
// // console.log('Array Length is : ',arr.length);
// // console.log('Array 3 element ',arr[2]);
// // console.log('last index of array is : ',arr[arr.length - 1]);
// // console.log('arrray concate is : ',arr.concat(brr));
// // console.log('joined array is : ', arr.join(' ')+ ' ' + brr.join(' '));
// // console.log(brr.reverse());
// console.log(arr.slice(2, 5));
// console.log(arr.)


// let number = 5 ;

// function factorial(num){
//     let fact = 1;
//     for(let i =1;i<=num;i++){
//         fact = fact*i;
//     }
//     return fact;
// }

// const factorial1 = factorial(5)
// console.log(factorial1)

let num = 4;
const fact = (num)  =>{
    return num <2 ? 1 : num * fact(num - 1);
}
console.log(fact(num))