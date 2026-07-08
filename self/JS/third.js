let arr = [1,2,2,3,3,33,54];
let num = 540;
let count = 0;
for(let i = 0; i<arr.length;i++){
    if(arr[i] == num) 
        count++;
}
if(count > 0){
    console.log('Count is :',count);
}else{
    console.log('Value not found');
}