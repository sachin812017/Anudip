// let a = 10;
// // const square = (a) => {
// //     return a * a;
// // }
// const square = (a) => a * a; 
// console.log(square(a))



// reverse a number 
// let a = 123456;
// let rev  = 0 ;
// while(a>0){
//     let rem = a % 10;
//     rev  = rev * 10 +rem;
//     a = parseInt(a/10);
    
// }
// console.log(rev)

// function reverse (num) {
//     return num.toString().split('').reverse().join('');
// }
// console.log(reverse('sdafsd'))

// Check if prime number 
// let a = 123;
// let flag = true;
// for(let i = 2; i<a;i++){
//     if(a %i == 0 ){
//         flag = false;
//         break;
//     }
// }
// console.log(flag)

//factorial of a number
// let num = 4;
// let fact = 1;
// for(let i = 1;i<=num; i++){
//     fact = fact * i;
// }
// console.log(fact)
// let fact = (num) =>{
//     return num < 2 ? 1: num * fact(num - 1 );
// }
// console.log(fact(num))

//find largest number in an array 
// let arr = [10,55,999,6332,554,555,50000]
// let max = arr[0];
// for(let i = 1;i<arr.length;i++){

//     if(arr[i] > max){
//         max = arr[i]
//     }
// }
// console.log(max)

//find min number in an array 
// let arr = [10,5,999,6332,554,555,50000]
// let min = arr[0];
// for(let i = 1;i<arr.length;i++){

//     if(arr[i] < min){
//         min = arr[i]
//     }
// }
// console.log(min)

// find second largest in an array 
// let arr = [10,5,999,6332,554,555,50000]
// let max = arr[0];
// let secondmax = arr[0];
// for(let i = 1;i<arr.length;i++){
//     if(arr[i] > max){
//         secondmax = max;
//         max = arr[i]
//     }else if(arr[i] > secondmax){
//         secondmax = arr[i]
//     }
// }
// console.log(secondmax)


// remove duplicate from array 
// const arr = [1, 2, 2, 3, 4, 4, 5,6,6,7];
// const unique = [...new Set(arr)]
// console.log(unique)

// const unique = [];
// for(let i = 0;i<arr.length;i++){
//     if(!unique.includes(arr[i])){
//         unique.push(arr[i]);
//     }
// }
// console.log('=> ',unique)

// const unique = [];
// unique.push(arr[0]);
// for(let i = 1;i<arr.length;i++){
//     for(let j=0;j<unique.length;j++){
//         if(arr[i] == unique[j]){
//             break;
//         }
//     }
//     if(j == unique.length){
//         unique.push(arr[i]);
//     }
// }

// console.log(unique)

// arrray variable counter accurance
let arr = [1,2,2,2,3,3,4,5,6,6,5];
