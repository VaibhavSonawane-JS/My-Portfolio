
// function sum(x){
//     return function(y){
//         return function(z){
//             var sumofVar=x+y+z;
//             console.group(sumofVar);
//         }
//     }

// }

// sum(2)(3)(4);


// function evaluate(operation){
//     return function(a){
//         return function(b){
//             if(operation==="sum") return a+b;
//             else if(operation==="multiply") return a*b;
//             else if(operation==="divide") return a/b;
//             else if(operation==="substract") return a-b;
//         }
//     }
// }

//console.log(evaluate("multiply")(2)(3));


// const b=[1,2,3,4,5,6,7,8,9,10];

// for(let i=0;i<10;i++){
//     setTimeout(()=>console.log(b[i]),1000);
// }

// for(var i=0;i<10;i++){
//     setTimeout(()=>console.log(b[i]),1000);
// }

// let obj={id:"1",name:"user22",age:"26", wor:"programmer"};


// console.log(Object.keys(obj));
// console.log(Object.values(obj));
// console.log(Object.entries(obj));

 

// const findVowel=(str)=>{
// let count=0;
// const vowels=['a','e','i','o','u'];
// for(let char of str){
//     if(vowels.includes(char)){
//         count++
//     }
// }
// return count;
// }

// console.log(findVowel('trial'));



// function rotateRight(arr,roations){
//     if(roations===0) return arr;
//     for (let i=0;i<roations;i++){
//         let element=arr.pop();
//         arr.unshift(element);
//     }

//     return arr;

// }


// console.log(rotateRight([1,2,3,4,5],3));


// let arr=[1,2,3,4,5,6,7];

// let uparr=arr.filter(val=>val>4)

// console.log(uparr);

// const arr=[1,0,2,0,3];
// const arr1=[];
// const arr2=[];

// for (let i of arr){
//     if(i===0){
//         arr1.push(i);
//     }
//     else{
//         arr2.push(i);
//     }
// }

// console.log([...arr2,...arr1]);


function createOrder(cart){

const pr  =new Promise(function(resolve,reject){

         if(!validateCart(cart)){
            const err=new Error("Cart is not valid");
            reject(err);
         }

         const orderID="12345";
         if(orderID){
            resolve(orderID);
         }
    })
}