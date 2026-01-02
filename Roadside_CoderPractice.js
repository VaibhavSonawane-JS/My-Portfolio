//1. track the value of varible by loging it before and after updating (menase log one time bfore, chnage and agin log.).

// var a=12;
// console.log(a);
// var a=30;
// console.log(a);


//2. console.log(100/0);  //Infinity


//3. let a=10;
// a=20;
// console.log(a); //20

//4. 
// console.log(typeof(null));  //object
// console.log(NaN===NaN);    //salse   NaN === NaN is false because NaN is not equal to anything, including itself, by IEEE 754 standard.

// let a;
// console.log(typeof a); //undefined
 
//to print sum of number from 1-10 using while
// var sum=0;
// var num=0;

// while(num<=10){
//     sum=sum+num;
//     num++;
    
// }
// console.log(sum);

//to print each char in str
// let str="JavaScript";

// for(let a of str){
//     console.log(a);
// }

//to skip even numbers
// for (let a=1; a<=20; a++){
//     if(a%2==0){
        
//     }
//     else{
//         console.log(a);
//     }
// }

//dow while to log numbers from 5 to 1,

// let a=5;
// do{
// console.log(a);
// a--;
// }while(a>=1);

//factorial
// let f=1;
// for(let a=1;a<6;a++){
//    f=f*a;
// }

// console.log(f);

//3*3 grid 
//1 2 3
//4 5 6
//7 8 9

// let hold=1;
// for(let a=1;a<4;a++){
//     let str="";
//     for(let b=1;b<4;b++){
//         str=str+`${hold}`
        
//         hold++;
//     }
//     console.log(str);
// }

// for loop to everse array [1,2,3,4,5]

// let A=[1,2,3,4,5];

// // for(i=0;i<A.length;i++){   this is using reverse method
// //   console.log(A[i]);
// // }

// let reversed=[];

// for(i=A.length-1;i>0;i--){
//     reversed.push(A[i]);    this will just print array in reverse , it is not making array reverse.
// }
// console.log(reversed); 

//To make original array reverse:

// let A=[1,2,3,4,5];

// for(let i=0;i<Math.floor(A.length/2);i++){
//     let temp=A[i];
//     A[i]=A[A.length-1-i];
//     A[A.length-1-i]=temp;
 
// }
// console.log(A);

//while loop to log numbers divisible by 5  from 1-100;

// let num=1;

// while(num<101){
//     if(num%5===0){
//         console.log(num);
//     }
//     num++;
// }

//for.. in to itrate over object to print keys

// let obj={
//     name:"vaibhav",
//     sname:"sonawane",
//     age:27
// }

// for(let key in obj){
//     console.log(`${key}:${obj[key]}`);
// }

//print array vlaues using for each

// let arr=["a","b","c","d"];

// arr.forEach((element)=>console.log(element));

//Print second element of array
// let arr=["a","b","c","d"];
// console.log(arr[1]);

//remove last element of arr
//  let arr=["a","b","c","d"];
//  arr.pop();
//  console.log(arr);

//extract first three elements of Array
// let arr=["a","b","c","d"];

// let ex=arr.slice(0,3);
// console.log(ex);

// console.log(arr.indexOf("c"));
// console.log(arr.includes("e")); // check if array included given item 

//concat two arryas;
// let arr1=[1,2];
// let arr2=[3,4];

// let arr3=arr1.concat(arr2);
// console.log(arr3);

//sort arr in ascending order

//let arr=[5,2,9,1];
// console.log(arr.sort().reverse());

// assecnding order using for loop
// for (let j=0;j<arr.length-1;j++){
//     for(let i=0;i<arr.length-1;i++){   // this for lopp will take larget item on right side.
//                                        as this is keeping one item at last, if we run it 5 times it will keep all laregst on right hats why outer loop.
//      if(arr[i]>arr[i+1]){
//         var temp =arr[i];
//         arr[i]=arr[i+1];
//         arr[i+1]=temp;
//      }
// }
// }
// console.log(arr);

//write to create copy of array without mutating original
// let arr=[5,2,9,1];

// //let arr2=[...arr];  //this will create copy
// //or
// let arr2=[];
// arr.forEach((element,index)=>{
// arr2.push(element);
// });

// console.log(arr2);

//function to check even odd
// function Check(num){
   
//     if(num%2===0) return "even";
//     return "odd";
// }

// console.log(Check(13))

//function for area of circle giving radius

// function Area(radius){
//     let AOfC= Math.PI*radius*radius;
//     console.log(AOfC);
// }

// Area(12);

//function that accepts array and return sum of its eelement;

// function sum(arr){
//     let add=0;
//     arr.forEach(element => {
//         add+=element;
//     });

//     console.log(add);
// }

// sum([1,2,3,4]);

//function to check if string starts with specific char

// function checker(str, char){
   
//      return str.startsWith(char);     // retrun str.toLowerCase.startsWith(char.toLowerCase);
// }
// console.log(checker("City","C")); //here it will give false if we pass "c" as char,we can write .toLowerCase to 

// function Char(c){
//     let str="India";
//     for(let i of str){
//         if(str[0]===c){
//             console.log("Starting with I");
//         }
//         console.log(`Not starting with ${c}`)
//     }
// }

// Char("d");

// function Max(a,b){
//     if(a>b){
//         console.log("Maximimu:"+ a);
//     }
//     else{
//         console.log("Maximum is:"+b)
//     }
// }
// Max(7,4);

// function Fact(num){
//     let factorial=1;

//     for(let i=1; i<=num;i++){
//         factorial=factorial*i;
//     }
//     console.log(factorial);
// }

// Fact(5);


//function that accepts string and returns its ResizeObserverSize

// function Reverse(str){
//    console.log(str.split("").reverse().join(""));
// }

// Reverse("Hi");

// let arr=[1,3,6,9,11];
// let max=arr[0];
// function Largest(){
    
//      for(var i=0;i<arr.length;i++){
//         if(arr[i]>max){
//             max=arr[i];
//         }
//      }

//      console.log(max);
// }

// Largest();

// function to write string in kebab case

// function Kebab(str){
  
//   console.log(str.split(" ").join("-"));
//   //or
//   console.log(str.replaceAll(" ","-"));
// }

// Kebab("Hello How are you");   // kebab is Hello-how-are-you

//to print 1 after 1sec 2 after 2 sec... using var
// function X(){

//     for(var i=0;i<5;i++){
//         function close(i){
//             setTimeout(function(){
//                 console.log(i);
//             },i*1000);
//         }

//         close(i);
//     }
// }
// X();

// function X(){      same usinf let.  as let will for new copy in evry run of loop because of its block scope.
//     for (let i=0;i<5;i++){
//         setTimeout(()=>{
//             console.log(i);
//         },i*1000);
//     }
// }
// X();


// function randomFunc() {
//     for (var i = 0; i < 2; i++) {
//       (function(i) {
//         setTimeout(() => console.log(i), 1000);
//       })(i);
//     }
// }

// randomFunc();

//String coercion
// console.log(5 == '5');
// console.log(5 === '5');
// console.log(1 == true);
// console.log(1 === true);
// console.log(1 + "2" + "2");
// console.log(1 + -"1" + "2");
// console.log("A" - "B" + "2");
// console.log(1 + "2" + "2");
// console.log(1 + +"2" + "2");
// console.log(1 + -"1" + "2");
// console.log(+"1" + "1" + "2");
// console.log("A" - "B" + "2");
// console.log("A" - "B" + 2);


//scoping
// let x=10;
// function foo(){
//     console.log(x);
//     let x=20;
// }
// foo();    // cannot access x before initialization.

// function testScope(){
//     console.log(a);   //undefined
//     console.log(b);    // reference error
//     console.log(c);    // nothing becuase reference error already above.

//     var a=1;
//     let b=2;
//     const c=3;
// }

// testScope();


//Promise.resolve().then(()=>console.log('Promise 1'));
// setTimeout(()=>console.log('Timeout 2'),0);

// How do you use Destructuring Assignment to swap variables?
// var a=1;
// var b=2;

// [a,b]=[b,a];

// console.log(a);
// console.log(b);

//flatten nested array into single array

// const myArray=[1,[2,[3,4],5]];

// const flattened=myArray.flat(Infinity); //or flat(Infinity);   //depth 2  we can kepp flat();// it takes one level. or flat(1); it takes 2level  and so on.

// console.log(flattened);

// const myArray=[1,[2,[3,4],5]];

// function flatten(arr){
//     const result=[];

//     for (const item of arr){
//       if(Array.isArray(item)){
//          result.push(...flatten(item));
//       }
//       else{
//         result.push(item);
//       }
//     }

//     return result;
// }

// console.log(flatten(myArray));

// console.log([1, 2] + {});

//console.log({} + {});
//console.log({} + [])  

// var obj={name:"vaibhav"};

// console.log(JSON.stringify(obj));

//fibonacci series
// let n=10;     //0,1,1,2,3,5,8
// let a=0;
// let b=1;
// let result;

// console.log(a); 
// console.log(b);

// for(let i=2; i<n;i++){
//   result=a+b;
//   console.log(result);
//   a=b;
//   b=result;
// }

//or

// function fibonacci(n){
//     const fib=[0,1];
//     for(let i=2;i<n;i++){
//         fib[i]=fib[i-1]+fib[i-2];
//     }
//     return fib;
// }

// console.log(fibonacci(2));

// palindrome checking: string is same from both end 

// function isPali(str){

//     let j=str.length-1;

//     for (let i=0;i<str.length/2;i++){
//         if(str[i]!==str[j-i]){
//             return false;
//         }

//     }
//     return true;
// }

// console.log(isPali("racecar"));
// console.log(isPali("hello"))


// function isPalindrome(str){
//     const cleaned=str.toLowerCase().replace(/[^a-z0-9]/g,'');

//     return cleaned=== cleaned.split('').reverse().join('');
// }

// console.log(isPalindrome("A man, a plan, a canal: Panama")); //true
// console.log(isPalindrome("hello world"));  //true


//arrange dates in asc or desc order

// const dates = ['20-05-2025', '20-10-2025', '20-05-2021', '20-05-2025',
// '20-05-2023'];

// const ascending=[...dates].sort((a,b)=>{
//     const dateA=new Date(a.split('-').reverse().join('-'));
//     const dateB=new Date(b.split('-').reverse().join('-'));

//     return dateA-dateB;
// })
// console.log(ascending)
//find max in array

// const arr=[5,1,3,2,6];

// const max= arr.reduce((acc,curr)=>{
//    if(curr>acc){
//     return curr;
//    }
//    else{
//     return acc;
//    }
// },0)

// console.log(max);


//  first name+ last name
//   const users = [
//  { id: 2, name: 'Bob', age: 30 },
//  { id: 1, name: 'Alice', age: 25 },
//  { id: 3, name: 'Charlie', age: 28 },
//  { id: 2, name: 'David', age: 35 },
// ];

// let output= users.map((obj)=>{
// return obj.name+obj.age;
// })

// console.log(output);


//output should be { 26:2, 75:1,50:1}
// const users=[
//     {firstName:"akshay", lastName:"saini",age:26},
//     {firstName:"donald", lastName:"trump",age:75},
//     {firstName:"elon", lastName:"musk",age:50},
//     {firstName:"deepika", lastName:"padukone",age:26}
// ];

// const output=users.reduce(function (acc,curr){
//     if(acc[curr.age]){          //obj.key  
//         acc[curr.age]=++acc[curr.age];
//     }
//     else{
//         acc[curr.age]=1;
//     }

//     return acc;
// },{}) 

// console.log(output);

//explaination:
// Initially, acc = {}.

// When you do acc[26] = 1;, it translates to:

// acc["26"] = 1;. (because keys are strings)

// Now, acc becomes: { "26": 1 }.
// When you write acc[curr.age], it means:

// Use the value of curr.age as the key to access or set a property on acc.

// For example, if curr.age is 26, then this is equivalent to acc["26"].
//const acc = {};
// const curr = { age: 26 };

// acc[curr.age] = 1; // This means: acc["26"] = 1;

// Now acc is: { "26": 1 }


//filter first name of all the user whose age<30   ["akshay","deepika"]
//  const users=[
//     {firstName:"akshay", lastName:"saini",age:26},
//     {firstName:"donald", lastName:"trump",age:75},
//     {firstName:"elon", lastName:"musk",age:50},
//     {firstName:"deepika", lastName:"padukone",age:26}
// ];

// let output=users.filter(user=>user.age<30).map((user)=>user.firstName);
  
// console.log(output);
 

// same using rduce
// let output=users.reduce((acc,curr)=>{
    
//     if(curr.age<30){
//         acc.push(curr.firstName);
//     }
//     return acc;
// },[]);

// console.log(output);

// unique objects only

// const users = [
//  { id: 2, name: 'Bob', age: 30 },
//  { id: 1, name: 'Alice', age: 25 },
//  { id: 3, name: 'Charlie', age: 28 },
//  { id: 2, name: 'David', age: 35 },
// ];

// const output=users.filter((obj,index,self)=>index===self.findIndex((t)=>t.id===obj.id));

// console.log(output);

//Allow only objects ID apprearing once
// const users = [
//  { id: 2, name: 'Bob', age: 30 },
//  { id: 1, name: 'Alice', age: 25 },
//  { id: 3, name: 'Charlie', age: 28 },
//  { id: 2, name: 'David', age: 35 },
// ];

// const counts=users.reduce((acc,curr)=>{    //curr means each user
// acc[curr.id]=(acc[curr.id]||0)+1;
// return acc;
// },{})

// const uniqueonce=users.filter((user)=>counts[user.id]===1);


// console.log(uniqueonce);


// function createBase(num){
//   return function(innum){
//     return innum+num;
// }
// }

// var addSix=createBase(6);
// addSix(10);  //returns 16
// addSix(21);  //return 27

//console.log(addSix(10));
//console.log(createBase(10)(21));


//Time optimization using closure for below code:

// function find(index){
//     let a=[];
//     for (let i=0;i<1000000;i++){
//         a[i]=i*i;
//     }

//     console.log(a[index]);
// }

// console.time("6");
// find(6);   op//36
// console.timeEnd("6");
// console.time("12");
// find(12);  op//144

// console.timeEnd("12");

//optimised code

// function find(index){
//     let a=[];
//     for (let i=0;i<1000000;i++){
//         a[i]=i*i;
//     }

//     return function (index){     
//         console,log(a[index]);
//     };
// }
 
// console.time("6");
// find(6);   op//36
// console.timeEnd("6");
// console.time("12");
// find(12);  op//144

// console.timeEnd("12");

//****Important question of output

//setTimeout output      (set timeout only runs after complete code has ran successfully)

// function a(){
//     for (var i=0;i<3;i++){
//         setTimeout(function log(){
//            console.log(i);
//         },i*1000);
//     }
// }

// a();   op/  3 3 3      //chane var to let for op// 1 2 3   

//or using var

// function a(){
//     for (let i=0;i<3;i++){
//         function close(i){
//             setTimeout(function log(){
//           console.log(i);
//         },i*1000);
//         }
//         close(i);
//     }
// }

// a();

//from here closure expamples upto currying
// How woould you use a closure to create a private counter
// function createCounter(){
//     let count=0;    // private var (_ we give to understand its privte, good practice)

//     return{
//          increament(){
//             count+=1;
//             return count;
//          },
//          decrement(){
//             count-=1;
//             return count;
//          },
//          getCount(){
//              return count;
//          }
//     }
// }
// const counter= createCounter();
// console.log(counter.increament());

// console.log(counter.decrement());

// console.log(counter.getCount());

// what is module pattern  /  in below code in publich method, private method can call and we can use it 
//The module pattern in JavaScript is a design pattern used to create self-contained units of code (modules) that encapsulate private variables and functions while exposing an interface of public methods. It typically uses an immediately-invoked function expression (IIFE) that returns an object. This object exposes only the parts of the code you want to be public, while internal variables and functions remain inaccessible from outside the module, achieving encapsulation.
// var Module=(function (){

//     function privateMethod(){
//       //do something
//       console.log("private");
//     }
//     return {
//         publicMethod:function(){
//             //can call privateMethod
//             console.log("public");
//         }
//     }
// })();

// Module.publicMethod();  //this will print public
// Module.privateMethod(); // this will give error

// one more exa:

// var myModule = (function() {
//   // Private variable
//   var privateVar = 'I am private';

//   // Private function
//   function privateMethod() {
//     console.log(privateVar);
//   }

//   return {
//     // Public method
//     publicMethod: function() {
//       privateMethod();
//     }
//   };
// })();

// myModule.publicMethod();   //I am prrivate

//Make this run only once:

// let view;
// function likeTheVideo(){
//     view="Roadside COder";
//     console.log("Subscribe to",view);
// }

// likeTheVideo();
  
// means if we call function like this any time it should rpint only once
// likeTheVideo();
// likeTheVideo();
// likeTheVideo();   

//so we can do something like this , its not that much generic but we can do this

// let view;
// function likeTheVideo(){
//     let called=0;

//     return function(){
//         if(called>0){
//             console.log("Already subscribed to Roadside Coder");
//         }
//         else{
//             view="Roadside coder";
//             console.log("subscribe to", view);
//             called++;
//         }
//     }
// }

// let isSubscribed=likeTheVideo();
// isSubscribed();

//Q: Implement caching /Memoize function.

// const clumsysquare=(num1, num2)=>{
//     for (let i=1;i<=100000000;i++){   }
//      return num1*num2;
// };

// console.time("First call");    
// console.log((clumsysquare(9467,7649)));   //this take less time thtn below even if it is same 
// console.timeEnd("First call");

// console.time("First call");
// console.log((clumsysquare(9467,7649)));
// console.timeEnd("First call");

//Memoization:

// function myMemoize(fn){
//     const res={};
//     return function(...args){
//         var argsCache=JSON.stringify(args);
//         if(!res[argsCache]){
//             res[argsCache]=fn.call(context||this,...args);
//         }
//         return res[argsCache];
//     };

// }
// const clumsyProduct=(num1, num2)=>{

//     for(let i=1;i<=10000000;i++){}

//     return num1+num2;
// }

// const memoizedClumsyProduct=myMemoize(clumsyProduct);
// console.time("First call");    
// console.log((clumsyProduct(9467,7649)));   //this take more time than below
// console.timeEnd("First call");

// console.time("First call");
// console.log((clumsyProduct(9467,7649))); //Now this will take veru less time than previous. 
// console.timeEnd("First call");


//another example:
// const memoize=(func)=>{
//   const cache={};      //"1,2":3  like thhis key vaalue will store here
  
//   return (...args)=>{
//     const key=args.join(',');
//     if(!(key in cache)){
//         cache[key]=func.apply(this,args);
//     }
//     return cache[key];
//   };
// };

// const add=(a,b)=>{
//     console.log('computing...');
//     return a+b;
// }
// const memoizedAdd=memoize(add);

// console.log(memoizedAdd(1,2))
// console.log(memoizedAdd(1,2))

// Currying in Js     :Currying is  function that takes one argument at a time and returns new function expecting next argument.   Conversion of function from callable as this f(a,b) into this f(a)(b)  

//f(a,b) into f(a)(b)
// function f(a,b){
//     return  `${a} ${b}`;;
// }
// console.log(f(5,6));

// function f(a){
//     return function(b){
//         return `${a} ${b}`;
//     };
// }

// console.log(f(5));   //thi will give op// function(b{return `${a} ${b}`;}; }) 
// console.log(f(5)(6));   //5 6

//Que: sum(2)(6)(1)

// function sum(a){
//     return function(b){
//         return function(c){
//             return a+b+c;
//         }
//     }
// }

// console.log(sum(2)(6)(1)); //op 9  

//Create function Evaluate which will perform sum multiply or divide according to first parameter.
//Evaluate(”sum”)(2)(4) ⇒ 2+4 = 6 on basis of input given to first param.

// function Evaluate (operation){
//     return function(a){
//         return function(b){
//             if(operation==="sum"){return a+b; }
//             else if(operation==="multiply"){return a*b; }
//             else if(operation==="divide"){return a/b; }
//             else if(operation==="substract"){return a-b; }
//             else return "Invalid Operation";
//         }
//     }
// }

// //console.log(Evaluate("substract")(5)(7));
// //or

// const mul=Evaluate("multiply");  // this is one of use case no need send multiply again and again.
// console.log(mul(3)(5));   //15
// console.log(mul(2)(6));    //12


//Infinite Currying  -> sum(1)(2)(3)...(n) 
 
// function add(a){
//     return function(b){
//         if(b) return add(a+b);   //returning itself  if(b)  means b has somithingpr b!==undefined
//         return a;
//     }
// }

// console.log(add(5)(2)(4)(8)());//op 19   it will keep on considering next arg as b till () no b

// another program for same thing:
// function sum(a) {
//   let currentSum = a;

//   function inner(b) {
//     if (b === undefined) return currentSum; // Base case to get the result
//     currentSum += b;
//     return inner;  // Return itself to chain calls
//   }

//   return inner;
// }

// console.log(sum(1)(2)(3)(4)()); // Output: 10
  

//(IN currying Number of nested functions depend on number of argument it received ( 3 args means 3 functions returning))

//Partial application: 
//Partial application fixes some arguments and returns a function expecting the remaining arguments.
//here arguments are 3, but functions are 2 so this is partial application
// function sum(a){
   
//     return function(b,c){
//         return a+b+c;
//     };
// }

// const x=sum(10);
// console.log(x(5,6));
// console.log(x(3,2));

// //or

// console.log(sum(20)(1,4));

// Manipulating DOM
//Real world application for currying
 
// so we can use this updateHeaderText again and again when we want to chnage text in h1, clickin button or anything  we dont need to do query selector again and again
// function updateElementText(id){
//     return function(content){
//         document.querySelector(`#${id}`).textContent=content;
//     };
// }

// const updateHeaderText= updateElementText('header');

// updateHeaderText("Subscribe to RoasideCoder");


//** IMportant question:
//Write a function curry() that converts f(a,b,c) into a curried function f(a)(b)(c) .

// function curry(func){
//     return function curriedFunc(...args){

//         if(args.length>=func.length){
//             return func(...args);
//         }
//         else{
//             return function(...next){
//                 return curriedFunc(...args,...next);
//             };
//         }
//     };
// }

// const sum=(a,b,c,d)=>a+b+c+d;

// const totalSum=curry(sum);

// console.log(totalSum(1)(2)(3)(4));   //op 10  if () this less than 4 it will show function as op

//Object baed que:

// const user={
//     name:"Roadside Coder",
//     age: 24
// };


// user.name="Piyush"; 
// console.log(user); // to access obj

// //user.name="Piyush";  //to modify obj

// delete user.age;  // to delete key for obj.

//Que op

// const func=(function (a){
//     delete a;
//     return a;
// })(5);
// console.log(func);  //Op 5   , so here delete will not affect to a,  because a is local variable and delete keyword only works for deleting objects key.


//Q: how to add key with spaces like: like this vide :true   ans: write key in double quotes

// const user={
//    name:"Roadside oder",
//    age:24,
//    "like this video": true
// };

// console.log(user);
// console.log(user["like this video"]);
//we can delete it like this alos  :  delete user["like this video"];
  
//how to add dynamic values in object (ans: key wrap in square bracket). like from below two variables firstName should be key, Piyush should be value

// const property="firstName";
// const name="Piyush";

// const user={
//     //property :name    //this will op: property:'Piyush'
//     [property] :name     // this will give correct op firstName:Piyush
// }

// console.log(user);

//How to loop through aray:  we cant use normal for loop,  use for..in loop

// const user={
//    name:"Roadside oder",
//    age:24,
//    itsAwsome:true
// }

// for(const key in user){
//     console.log(key);  //give all keys 
//     console.log(user[key]);  // give all values   user.key will not work here
// }

// Use dot notation for fixed property names.

// Use bracket notation when property names are dynamic or stored in variables.

// user.key looks for property literally named "key", not the value of variable key.

//what is output
 
// nptice a is two times.
// const obj={
//     a:"one",
//     b:"two",
//     a:"three"
// };

// console.log(obj); //op a:three, b:two   if two keys with same name, last value will be taken, but key will be still at 1st posititon


//Q: create a function multiplyByTwo(obj) that multiplies all numeric property values of nums by 2.

// let nums={
//     a:100,
//     b:200,
//     title:"My nums"
// };


// function mul(){
//     for(const key in nums){
//         if(typeof nums[key]==="number")
//             nums[key]*=2;
       
//     }
//     return nums;

// }

// console.log(mul()); op//{a:200,b:400, title:"My nums"}

//Q whats the output of the following code?
//***Importanat 

// const a={};
// const b={key:"b"};
// const c={key:"c"};

// a[b]=123;    //a["[object Object]"]=123;
// a[c]=456;    //a["[object Object]"]=456;

// console.log(a[b]);//op 456.

// we cannot assign b as key to a as its Object, and  to make this part {key:"b"} to key it should be converted to String
// which will be "[object Object]"
// so a will be  const a={"[object Object]":123};
// again it overlapped with const a={"[object Object]":456};  for c  and that will be output

//Q what is JSON.stringify and JSON.parse? 
// Converts a JavaScript object or value into a JSON string.
// const jsonString = '{"name":"John","age":30}';
// const obj = JSON.parse(jsonString);
// console.log(obj.name);  // Output: John

//Converts a JSON string back into a JavaScript object.
// const jsonString = '{"name":"John","age":30}';
// const obj = JSON.parse(jsonString);
// console.log(obj.name);  // Output: John

//Usecase of this is to store datain local storage 

// const user={
//     name:"piyush",
//     age:24
// }; 

// const strObj=JSON.stringify(user);
// localStorage.setItem("test", strObj);

// console.log(JSON.parse(localStorage.getItem("test")));

//Q What is output
//Spread operator is used to spread properties of object or array.

//console.log([..."Lydia"]);  //op  ['L','y','d','i','a']

//Q what is output?
// const user={name:"Lydia",age:21};
// const admin={admin:true,...user};

// console.log(admin);  //op  admin:true,name:"Lydia",age:21

// const settings={
//     username:"piyush",
//     level:19,
//     health:90,
// };

// const data=JSON.stringify(settings,["level","health"]);  // if we give keys in sq bracket in stringify, it will stringify only those keys, it will ignore others.
// console.log(data);  

//op: {level":19,"health":90}


// const shape={
//     radius:10,
//     diameter(){
//         return this.radius*2;
//     },
//     perimeter:()=>2*Math.PI*this.radius,
// };

// console.log(shape.diameter()); //20     normal function will be pointed to inside object.
// console.log(shape.perimeter()); // NaN   arrow function will pointed to window object

//What is destructuring in objects
//Destructuring in objects is a JavaScript syntax that allows you to extract properties from an object and assign them to variables in a concise way.
   
// let user={
//     name:"piyush",
//     age:24
// }

// const {name}=user;
// console.log(name); //piyush

//How to rename destructured value?
//  let user={
//     name:"piyush",
//     age:24
// } 
// const name="Roadside coder";  //name here 

// const {name:myname}=user;            // and here will casue issue so we can ad semicolon and rename
// console.log(myname);


// another exa:

// const person = { name: "John", age: 30 };

// // Extract 'name' and 'age' properties into variables
// const { name, age } = person;

// console.log(name); // John
// console.log(age);  // 30

//destructuring can be done on nested objects as well

// let user={
//     name:"piyush",
//     age:24,
//     fullName :{
//         first:"Piyush",
//         last:"Agarwal",
//     },
// } 
// const{fullName:{first}}=user;

// console.log(first); 

//What is op
 
//This will not give op as rest operator should be rest parameter

// function getItems(fruitList,...args,favouriteFruit){    //error
//     return [...fruitList,...args,favouriteFruit]    //here it is spread so it will work if above rest we give at last
// }

// getItems(["banana","apple"],"pear","orange");

// function getItems(fruitList,favouriteFruit,...args){    //error
//     return [...fruitList,...args,favouriteFruit]    //here it is spread so it can be used in between
// }

// console.log(getItems(["banana","apple"],"pear","orange"));

//Object referencing

// let c={greeting:"Hey!"};
// let d;

// d=c;
// c.greeting="Hello";
// console.log(d.greeting);  //Hello   for d, we are providing reference to C

//here both objcets in below statements are different so it will return false 

// console.log({a:1}=={a:1});   //flase  
// console.log({a:1}==={a:1});  //false

//In JavaScript, objects are compared by reference, not by their content.
//{a:1} creates a new object each time, so you have two different objects in memory even though they look identical.
//When you use == or === to compare objects, JavaScript checks if they refer to the same object (same memory location), not if their contents are equal.

// let obj1 = {a: 1};
// let obj2 = {a: 1};
// let obj3 = obj1;

// console.log(obj1 == obj2);  // false, different objects
// console.log(obj1 === obj2); // false, different objects
// console.log(obj1 === obj3); // true, same reference
//* for arrays also it is same because arrays are objects in js.

// let person ={name:"Liyda"};

// const members=[person];    // array memeber hold reference to object.
// person=null;

// console.log(members);  // name:Lyda

//Q Op
// const value={number:10};

// const multiply=(x={...value})=>{
//     console.log((x.number*=2));
// };


// multiply();    //20
// multiply();    //20
// multiply(value);  //20
// multiply(value);  //40


//Q what is output

// function changeAgeReference(person){
//      person.age=25;      //here changed age in original personObj1
//      person={
//         name:"john",
//         age:50
//      };
//      return person;
// }

// const personObj1={
//     name:"Alex",
//     age:30
// };

// const personObj2=changeAgeReference(personObj1);

// console.log(personObj1);   //{name: 'Alex', age: 25}
// console.log(personObj2);   //{name: 'john', age: 50}

// Objects in JavaScript are passed by reference. The parameter inside the function initially points to the same object as the argument.
// Mutating properties via the reference affects the original object.
// Reassigning the parameter variable inside the function creates a new object that does not affect the original.
// The reassignment only changes what the local parameter refers to, not the original argument.


 //Q   what is shallow copy and deep copy? and how to deep copy/clone an object?

//when one object holds references to other(which we are copying), its called shallow copy.
// when we completely clone object to different variable, that is called deep copy. here no references to other object

// let user={
//     name:"Roadside Coder",
//     age:24
// };

//const objectClone=Object.assign({},user); //way 1 to deep copy   //Object.assign(target, source)
//const objectClone=JSON.parse(JSON.stringify(user));   //way2
//const objectClone={...user};   //way3
// objectClone.age=30;  // to check clone not refereced to original
// console.log(user,objectClone);


//this keyword
//there are two types of object binding: 1-Implicit 2-Explicit
// Implicit binding is apllied when you invoke a function in object using Dot (.) Notatio n
// in implicit, this keyword will point to object on left side of Dot.
//explicit will be done by call, bind and apply

  //this keyword in js is used for referencing something like object

//   this.a=5;
//   console.log(this.a);



//this.a=5;
// function getParam(){        //normal function pointing to global object this
//     console.log(this.a);
// };

// const getParam=()=>{      //arrow function target to outer normal function   //arrow function alos pointing to global object in this case. but in object this behaves differently
//  console.log(this.a);
// };
// getParam(); 


// let user={
//     name:"Piyush",
//     age:24,
//     childObj:{
//         newName:"Roadside Coder",
//         getDetails(){    //this is shorthand for getDetails:function(){}  //'this' in method points to the object itself
//             console.log(this.newName, "and", this.name);   
//         },
//     },
// };
// user.childObj.getDetails();
//Roadside coder and undefined  because normal function target to immediate parent only i.e. childObj here


// let user={
//     name:"Piyush",
//     age:24,
//     getDetails:()=>{
//         console.log(this.name);    
//     },
// };

// user.getDetails();

//Op  : Nothing blank..  because this in arrow function  point to immediate parent Funtiononly, not from objectes i.e. user object here. it will point to window object

// let user={
//     name:"Piyush",
//     age:24,
//     getDetails(){
//         const nestedArrow=()=>console.log(this.name); 
//         nestedArrow() ;  
//     },
// };

// user.getDetails();   //Op: Piyush      as this in arrow will point to parent function and parent function point to parent object


//this in class and constructor

// class user{
//     constructor(n){
//         this.name=n;
//     }

//     getName(){
//         console.log(this.name);
//     }
// }

// const User =new user("Piyesh");

// User.getName()

//Op: Piyush


//OP que on this keyword

// const user={
//     firsName:"Piyush!",

//     getName(){
//         const firstName="Piyush Agarwa!";
//         return this.firsName;     //this will refere to user object(parent)
//     }
// };

// console.log(user.getName());   //Piyush! 

// function makeUser(){
//     return{
//         name:"John",
//         ref:this,      //this will point to window object and window object dont have anything 
//     }
// }

// let user=makeUser();

// console.log(user.ref.name);       //console.log(user.ref);     this will give window object

//Op: noting..blanck 
//The function makeUser is a regular function call (not called as a method of an object).

// Inside such a regular function call, the value of this is the global object (window in browsers).

// So, ref: this inside the returned object is actually referring to window.

// window does not have a property name with value "John", so user.ref.name is undefined.

//to fix this make ref to object method

// function makeUser(){
//     return{
//         name:"John",  //this will point to window object and window object dont have anything 
//         ref(){
//               return this;
//           }     
//     }
// }

// let user=makeUser();

// console.log(user.ref().name);

//Op: John

//Q op

// const user={
//     name:"Piyush Agarawal",
//     logMessage(){
//         console.log(this.name);
//     },
// }

// setTimeout(user.logMessage,1000); //Op: //Nothing will printed, because in setTimeout it will consider it as callback and not a method of object. 

//How to fix :

// const user={
//     name:"Piyush Agarawal",
//     logMessage(){
//         console.log(this.name);
//     },
// }

// setTimeout(function(){
//     user.logMessage();
// },1000);

// const user={
//     name:"Piyusg",
//     greet(){
//         return `Hello, ${this.name}`;
//     },
//     farewell:()=>{
//         return `Goodbye,${this.name} !`
//     }
// }

// console.log(user.greet());  //Op: Hello, Piyush
// console.log(user.farewell());  // Goodbye, !  Goodbye, nothing blank.

//Q Create an object calculator: (for + and *)

// let calculator={
//     read(){
//         this.a=parseInt(prompt("a=",0));   //promp("a", 0)-> 0 is default value
//         this.b=parseInt(prompt("b=",0));
//     },
//     sum(){
//        return this.a +this.b; 
//     },
//     mul(){
//        return this.a * this.b; 
//     }
// };

// calculator.read();
// console.log(calculator.sum());
// console.log(calculator.mul());

//Q op?

// var length=4;

// function callback(){
//     console.log(this.length);   //Op  4
// }

// const object={
//     length:5,
//     method(fn){
//         fn();
//     },
// };

// object.method(callback);   //(we are not calling callback here just passing it)


//arguments keyword take all of the parameters sent to function as an array

// var length=4;

// function callback(){
//     console.log(this.length);   //3
// }

// const object={
//     length:5,
//     method(){   //arguments= [callback,2,3] // callback will check its parent and here its array.  //it will print lenght of this array as 3
//        // console.log(arguments);
//         arguments[0]();
//     },
// };

// object.method(callback,2,3);

//Op: 3

// arguments[0]() is a method call on arguments, so this === arguments.

// this.length inside callback shows the length of arguments.

//Q: Implement this code

// const result=calc.add(10).multiply(5).substract(30).add(10);
// console.log(result.total);

//it should keep on performing : initil value 0, so add 10 to 0, then multiply 5 t previous result, then ubstract 30 from previus result...
 //answer code:

// const calc={
//     total:0,
    
//     add(a){
//         this.total+=a;
//         return this;
//     },
//     multiply(a){
//         this.total *=a;
//         return this;
//     },
//     substract(a){
//         this.total -=a;
//         return this;
//     }
// }

// const result=calc.add(10).multiply(5).substract(30).add(10);

// console.log(result.total);
//This code uses a programming technique called method chaining, which allows you to call multiple methods on the same object consecutively in a single statement.


//Call, Bind and Apply in javascript  (Explicit binding)

//Q what is call?

//call method available for all functions in jsx

// var obj={name:"Piyush"};

// function sayHello(){
//     return "Hello" +this.name;
// }
// console.log(sayHello());     //op:  Hello  ( this.name will point to window object and there is nothing so it will not print anything.)

// var obj={name:"Piyush"};

// function sayHello(age){
//     return "Hello" +" "+this.name+" "+age;
// }
// console.log(sayHello.call(obj,48));   //op Hello Piyush   // we can give  obj to which it should point then quama and argument  and give quama(,) for next arguments.

//In apply we give arguments in array that is only difference
// var obj={name:"Piyush"};

// function sayHello(age, profession){
//     return "Hello" +" "+this.name+" "+age + " and is an " + profession;
// }
// console.log(sayHello.apply(obj,[24,"Soft Enggg"])); 

//in Bind we dont call function directly,it just return function which we can call letter

// var obj={name:"Piyush"};
// function sayHello(age, profession){
//     return "Hello" +" "+this.name+" "+age + " and is an " + profession;
// }

// const bindFunc =sayHello.bind(obj);

// console.log(bindFunc(24,"Software Engineer"));
// console.log(bindFunc(69,"Youtuber"));         //like this we can reuse with help of bind

//OP?
// const person ={name:"Piyush"};

// function sayHi(age){
//     return `${this.name} is ${age}`;
// }

// console.log(sayHi.call(person,24));   //Piyush is 24
// console.log(sayHi.bind(person,24));   // function.... whole function    becaue bind give function which can be called letter.

//op?

// const age=10;

// var person ={
//     name:"Piyush",
//     age:20,
//     getAge:function(){
//         return this.age;
//     }
// };

// var person2={age:24};

// console.log(person.getAge.call(person2));    // 24    same can done with apply and bind

//vid10:9:36 emoji que.

//Q  Call printAnimals such that it prints all animals in object

// const animals=[
//     {species:"Lion", name:"King"},
//     {species:"Whale",name:"Queen"},
// ];

// function printAnimals(i){
//     this.print=function(){
//         console.log("#"+i +" "+ this.species + ": "+ this.name);
//     }
//     this.print();
// }

// // printAnimals();  //undefined
// // printAnimals.call(animals);//undefined

// for (let i=0; i<animals.length;i++){
//     printAnimals.call(animals[i],i);    // we have to give object as arg, so animalls is array thats why animals[i]
// }

//Op: #0 Lion: King
//    #1 Whale: Queen


//Q: Append an array to another array

// const array=["a","b"];
// const elements=[0,1,2];

// array.push.apply(array, elements);   //array.push.apply(context(or source)), arrayfor bind args)

// console.log(array);  // ['a', 'b', 0, 1, 2]


//Using apply to enhance built in functions
//fiind min/max number in array

// const numbers=[5,6,2,3,7];

// console.log(Math.max.apply(null,numbers));  //op:7    //null menas we dont want to give context
// console.log(Math.min.apply(null,numbers));  //op: 2

//op?

// function f(){
//     console.log(this);    //op window object
// }

// let user={
//     g:f.bind(null),       //bind will return other function f, having context null. so this will poin to window obj
// };

// user.g();

//OP  window object

//Q  Bind chaining     (//there is no bind chaining actually, a function will be bound by first bind only.)

// function f(){
//     console.log(this.name);
// }
// f= f.bind({name:"john"}).bind({name:"Ann"});  //there is no bind chaining actually, a function will be bound by first bind only.

// f();   //op:   John

//Q  Fix the line 22 to make code work properly

// function checkPassword(success, failed){
//     let password=prompt("Password?","");
//     if(password=="Roadside Coder")  success();
//     else failed();
// }

// let user={

//     name: "Piyush Agarwa",

//     loginSuccessful(){
//         console.log(`${this.name} logged in`);
//     },
//     loginFailed(){
//         console.log(`${this.name} failed to log in`);
//     },
// }

// //checkPassword(user.loginSuccessful,user.loginFailed);  //Fix this line

// checkPassword(user.loginSuccessful.bind(user),user.loginFailed.bind(user));

//Q:  Partial applictaion for login function, modufication of above question.
// what you'll pass in checkPassword(?,?);     before we created 2 functions here only one so how to pass so that in result true or false will go.

// function checkPassword(ok, fail){
//     let password =prompt("Password?","");
//     if(password=="Roadside Coder") ok();
//     else fail();
// }


// let user={
//     name:"Piyush",

//     login(result){
//        console.log(this.name+(result?" login successful":"login failed"));
//     }
// };

// //checkPassword(?,?);

// checkPassword(user.login.bind(user,true),user.login.bind(user,false));  //In order to return function we can use bind

//Explicit Binding with Arrow function
//what is Op?
//we can't manipulate arraow function with call bind and apply
// const age=10;

// var person={
//     name:"Piyush",
//     age:20,
//     getAgeArrow:()=>console.log(this.age),
//     getAge: function(){
//         console.log(this.age);
//     }
// }

// var person2={age:24};
// person.getAgeArrow.call(person2);//?  //undefined    because arrao take context from parent normal function, as its not here it will point to window object nd it will undefined.
// person.getAge.call(person2);//?   //op: 24

//polyfill for call and bind 9th vdo 27 minute.

//Promises
//Javascript will execute synchronous code first and then async code even if it is 0 sec.
//async code:

// console.log("start");

// function importantAction(username){
//     setTimeout(()=>{
//         return `subscribe to ${username}`;
//     },1000);
// }

// const message =importantAction('Roadside Coader');

// console.log(message);  //undefined,  //thi is not inside async code, as set timeout will make it async and it will not have value at that moment so it will print undefined
// console.log("stop");

// how to make it work?

// console.log("start");

// function importantAction(username,cb){    //cb -callback
//     setTimeout(()=>{
//         cb(`subscribe to ${username}`);
//     },1000);
// }

// const message =importantAction('Roadside Coder', function(message){
//     console.log(message);
// });
// console.log("stop");

// modified   //callbacks    we use like this 

// console.log("start");

// function importantAction(username,cb){    //cb -callback
//     setTimeout(()=>{
//         cb(`subscribe to ${username}`);
//     },1000);
// }

// function likeTheVideo(video,cb){
//     setTimeout(()=>{
//         cb(`Like the ${video} video`)
//     },1000);
// }

// function shareTheVideo(video,cb){
//     setTimeout(()=>{
//         cb(`Share the ${video} video`)
//     },1000);
// }

// const message =importantAction('Roadside Coder', function(message){
//     console.log(message);
//     likeTheVideo("Javascript interviw question",(action)=>{
//         console.log(action);
//         shareTheVideo("Javascript interviw question",(action)=>{
//         console.log(action);
//         });

//     })

// });
// console.log("stop");


 //Pomise basic code

//  console.log("start");

//  const sub =new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         const result=true;
//         if(result) resolve("Subscribed to Roadside Coder");
//         else reject(new Error("Why aren't you subsscribed to Roadside coder?"));
//     },2000);
//  });

//  sub.then((res)=>{
//     console.log(res);
//  })
//  .catch((err)=>{
//     console.log(err);
//  });

//  console.log("stop");         

 //op : start 
  //    stop
  //    Subscribe to Roadside Coder

  //try logong sub:  console.log(sub);   promise will show fullfilled after 2 sec


  //This is also same as above:

//   console.log("start");

//   const sub=Promise.resolve("Subscribed to Roadside Coder");
//   console.log(sub);

//   sub.then((res)=>console.log(res));
  
//   console.log("stop");
//similarly we can write for reject, using .catch

// above callback code  using  promise and promise chain

// console.log("start");

// function importantAction(username){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`subscribe to ${username}`);
//         }, 1000);
//     })
// }

// function likeTheVideo(video){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`Like the ${video}`);
//         }, 1000);
//     })
// }

// function shareTheVideo(video){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`subscribe the ${video}`);
//         },1000);
//     })
// }

//we can do like this but its again pyramid
// importantAction("Roadside Coder").  //from here
// then((res)=>{console.log(res);
//     likeTheVideo("Javascript Interview Question").then((res)=>{
//         console.log(res);
//         shareTheVideo("Javascript Interview Question").then((resolve)=>{
//             console.log(res);
//         })
    
//     })
// })
// .catch((err)=>console.error(err));

// console.log("stop");    // upto here  pyramid

//so we can solve it with promise chaining

// importantAction("Roadside Coder")     //calling this means getting promise in return,so wecan .then..
//  .then((res)=>{
//     console.log(res);
//     return likeTheVideo("Javascript Interview Question");
//  })
//  .then((res)=>{
//     console.log(res);
//     return shareTheVideo("Javascript Interview Question");
//  })
//  .then((res)=>{
//     console.log(res);
//  })
// .catch((error)=>console.log(err));

// console.log("stop");

//again w can reduce chaining using promise cobinator

//Promise combintor help us to execute more than one promise at a time, then return res accordingly.
//There are 3 types:

//1. Promise.all()    //run all promises in parallel, and return result of all success promises, if any one fail, it will fail complete promise.all  //It takes promises array

// console.log("start");

// function importantAction(username){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`subscribe to ${username}`);
//         }, 1000);
//     })
// }

// function likeTheVideo(video){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`Like the ${video}`);    // to check if any one failed, what happens chnage resolv to reject
//         }, 1000);
//     })
// }

// function shareTheVideo(video){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`subscribe the ${video}`);
//         },1000);
//     })
// }
// Promise.all([
//     importantAction("Roadside Coder"),
//     likeTheVideo("Javascript Interview Question"),
//     shareTheVideo("Javascript Interview Question")
// ])
// .then((res)=>{
//     console.log(res);     // it will retun array of strings in promise configurator
// })
// .catch((err)=>{
//     console.log(err);      //and here console.error('Error promises filed'). 
// })
// console.log("Stop");


//2. Promise.race()
// Promise.race([            // any promise which get resolv or reject first that will be given in output.
//     importantAction("Roadside Coder"),
//     likeTheVideo("Javascript Interview Question"),
//     shareTheVideo("Javascript Interview Question")
// ])
// .then((res)=>{
//     console.log(res);     // it will retun array of strings
// })
// .catch((err)=>{
//     console.log(err);      //and here console.error('Error promises filed'). 
// })
// console.log("Stop");

//3. Promise.allSettled()

// Promise.allSettled([            // any promise or promises  which get resolv first that will be given in output  even if any rejected that will be also given in output. fullfilled as well as rejected.
//     importantAction("Roadside Coder"),
//     likeTheVideo("Javascript Interview Question"),
//     shareTheVideo("Javascript Interview Question")
// ])
// .then((res)=>{
//     console.log(res);     // it will retun array of strings
// })
// .catch((err)=>{
//     console.log(err);      //and here console.error('Error promises filed'). 
// })
// console.log("Stop");


//4. Promise.any()      it only return first fullfilled promise and ignores all rejected one. If all promises failed, then it will give all promises are failed error.  aggregator error.

// async await

//we can use async await to resolve promises.

// console.log("start");

// function importantAction(username){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`subscribe to ${username}`);
//         }, 1000);
//     })
// }

// function likeTheVideo(video){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`Like the ${video}`);    // to check if any one failed, w//Using await pauses execution until the Promise settles
//         }, 1000);
//     })
// }

// function shareTheVideo(video){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`subscribe the ${video}`);
//         },1000);
//     })
// }

// const result= async ()=>{      // we can make function async    ,  error we can handle using try catch
//     try{
//     const message1= await importantAction("Roadside coder");   //and we can make promise await till it fullfilled  so for all promises we can get result. Using await pauses execution until the Promise settles
//     const message2= await likeTheVideo("Js Interview question");
//     const message3= await shareTheVideo("Js Interview question");

//     console.log({message1,message2,message3})
//     }
//     catch(error){                             //The error in the .catch(error) block comes from the Promise being rejected with a value or an error object.
//         console.log("Promises Failed", error);
//     }
// }

// result();

// console.log("stop");



//Promise output questions 
// // Q op?


// console.log("start");

// const promise1=new Promise((resolve, reject)=>{
//      console.log(1);     //as this is asynchronous code this will execute first.
//      resolve(2);
// });

// promise1.then((res)=>{      //resolve will print when e do this .then. and promise is asyn so it will exeute localStorage.
//     console.log(res);
// })

// console.log("end");

// Q op?


// console.log("start");

// const promise1=new Promise((resolve, reject)=>{
//      console.log(1);     //as this is asynchronous code this will execute first.
//      resolve(2);
//      console.log(3);      ////as this is asynchronous code this will execute first.
// });

// promise1.then((res)=>{      //resolve will print when e do this .then. and promise is asyn so it will exeute localStorage.
//     console.log(res);
// })

// console.log("end");

//Modified Q    resolve is removed  ,  if no resolve code will not go in .then
// const promise1=new Promise((resolve, reject)=>{
//      console.log(1);     //as this is asynchronous code this will execute first.
//      console.log(3);      ////as this is asynchronous code this will execute first.
// });

// promise1.then((res)=>{      //resolve will print when e do this .then. and promise is asyn so it will exeute localStorage.
//     console.log(res);
// })

// console.log("end");

//modifed  //added fn( )  //  as fn is called after middle, so first middle, then 1 .

// console.log("start");

// const fn=()=>
//     new Promise((resolve, reject)=>{
//      console.log(1);     //as this is asynchronous code this will execute first.
//      resolve("success");
//     });

//      console.log("middle");

// fn().then((res)=>{      //resolve will print when e do this .then. and promise is asyn so it will exeute localStorage.
//     console.log(res);
// })

// console.log("end");

// function job(){
//     return new Promise(function (resolve, reject){
//           reject();
//     })
// }

// let promise=job();

// promise
// .then(function(){
//     console.log("success 1");
// })
// .then(function(){
//     console.log("success 2");
// })
// .then(function(){
//     console.log("success 3");
// })
// .catch(function(){
//     console.log("Error 1")
// })
// .then(function(){
//     console.log("success 4");
// });


//Op  Error 1
//    success 4    becuase error was handled at catch only, so it will execute next .then
//.catch() handles the rejection by executing its function (console.log("Error 1")). Importantly, .catch() returns a new promise that is now resolved (fulfilled) — unless the .catch() itself throws or returns a rejection.
//This newly resolved promise is then picked up by the next .then() handler, which executes, logging "success 4".


// function job(state){
//     return new Promise(function(resolve ,reject){
//         if(state){
//             resolve ("success");
//         }
//         else{
//             reject("error");
//         }
//     })
// }

// let promise=job(true);


// promise
// .then(function(data){
//     console.log(data);

//         return job(false);  //here promise will reject, that will catch by below catch
    
// })
// .catch(function(error){
//     console.log(error);

//     return "Errror Caught";   //this is simple string  so it true,// it will be resolved  promise. whill will return the string and in next then it will print it .
// })
// .then(function (data){
//     console.log(data);   //data is "Error caught"

//     return job(true);

// })
// .catch(function(error){
//     console.log(error);
// })
//op:
//success
//error
//Error Caught


// function job(state){
//     return new Promise(function(resolve ,reject){
//         if(state){
//             resolve ("success");
//         }
//         else{
//             reject("error");
//         }
//     })
// }

// let promise=job(true);


// promise
// .then(function(data){
//     console.log(data);    //success

//         return job(true);  
    
// })
// .then(function(data){
//     if(data!=="victory"){
//         throw "Defeat";     //throw error, so its rejected promise.
//     }

//     return job(true);
// })
// .then(function(data){
//     console.log(data);
// })
// .catch(function(error){
//     console.log(error);   //defeat
//     return job(false);
// })
// .then(function(data){
//     console.log(data);
//     returnjob(true);
// })
// .catch(function(error){
//     console.log(error);     //error
//     return "Error Caught";     
// })
// .then(function(data){       // data is Error Caught here
//     console.log(data);      //error caught
//     return new Error("test");  //Not returning a promise
// })
// .then (function(data){
//     console.log("sucess:",data.message);   //success:test
// })
// .catch (function(data){
//     console.log("sucess",data.message); 
//})

//Op://
// success
// Defeat 
// error
// error caught
// success:test


//Q  : create a promise called first promise, which will resolve to text called first, create second promise which will resolve to first promise that we created.

// const firstPromise=new Promise((resolve, reject)=>{

//     resolve ("First!");
// });

// const secondPromise=new Promise((resolve, reject)=>{
//     resolve(firstPromise);
// })
// .then((res)=>{
//     console.log(res)
// })
// //.then((res)=>console.log(res));

//Op: First!

//QRewrite this example using async/await instead of .then/carch

// function loadJson(url){
//     return fetch(url).then((response)=>{
//         if(response.status==200){
//              return response.json();
//         }
//         else{
//             throw new Error(response.status);
//         }
        
//     })
// }

// loadJson("https://fakeurl.com/no-such-user-json").catch((err)=>
//      console.log(err);
// );

//with async/await

// async function loadJson(url){
    
//     let response =await fetch(url);
//     if(response.status==200){
//        let json=await response.json();
//        return json;    
//     }
//     throw new Error(response.status);

// }

// loadJson("https://fakeurl.com/no-such-user-json").catch((err)=>
//      console.log(err);
// );

//Q solve the promises recursively


// function importantAction(username){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`subscribe to ${username}`);
//         }, 1000);
//     })
// }

// function likeTheVideo(video){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`Like the ${video}`);    // to check if any one failed, w//Using await pauses execution until the Promise settles
//         }, 1000);
//     })
// }

// function shareTheVideo(video){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(`subscribe the ${video}`);
//         },1000);
//     })
// }

// function promRecurse(funcPromises){
//     if(funcPromises.length===0) return;

//     const currPromise=funcPromises.shift();    //let arr=[1,2,3]   arr.shift()   op: [2,3]  return 1;    .shift( removes first element and returns removed elemet)
        //menas from above line we will get first promise in array as shift removes and return
//    
//      currPromise
//     .then((res)=>console.log(res))
//     .catch((err)=>console.error(err));

//     promRecurse(funcPromises);
    
// }

// promRecurse([importantAction("Roadside Coder"),
//     likeTheVideo("Javascript Interview Question"),
//     shareTheVideo("Javascript Interview Question")
// ]);

//promise polyfill video 11 47min


//Debouncing and Throttling
//Debounce waits until the events stop happening for a certain time, then it runs the function just once.
//Q:  create a button UI and add debounce as follows:
      // --> show "Button pressed <x> Times" every time button is pressed
      // --> Increase "Triggered <Y> Times" count after 800ms of debounce    (means when we press button only pressed should increse, and when we stop after 800 ms or more, triggered should increse)


      // we can use lodash library for debounce or our custon function. install lodas (i.e take cdn of lodash and add in html)

      // const btn =document.querySelector(".increment_btn");
      // const btnPress =document.querySelector(".incremenet_pressed");
      // const count =document.querySelector(".incremenet_count");

      // var pressedCount=0;
      // var triggerCount=0;

      // const debounced= _.debounce(()=>{   //_.debounce is from lodash 
      //   count.innerHTML=++triggerCount;
      // },800);

      // btn.addEventListener("click", ()=>{
      //   btnPress.innerHTML= ++pressedCount;
      //   debounced();
      // })

     
     
     // Throttle in JavaScript means making sure a function doesn't run too many times in a short period. It limits how often the function can run, for example, once every second, no matter how many times an event happens.
     
     // here even if we press button many time, throttle function will called only after 800 ms.
     
    //  const btn =document.querySelector(".increment_btn");
    //   const btnPress =document.querySelector(".incremenet_pressed");
    //   const count =document.querySelector(".incremenet_count");

    //   var pressedCount=0;
    //   var triggerCount=0;

    //   const throttleCount= _.throttle(()=>{   //_.debounce is from lodash 
    //     count.innerHTML=++triggerCount;
    //   },800);

    //   btn.addEventListener("click", ()=>{
    //     btnPress.innerHTML= ++pressedCount;
    //     throttleCount();
    //   })


    //polyfill for debounce

    //  const btn =document.querySelector(".increment_btn");
    //   const btnPress =document.querySelector(".incremenet_pressed");
    //   const count =document.querySelector(".incremenet_count");

    //   var pressedCount=0;
    //   var triggerCount=0;

    // const myDebounce=(cb,d)=>{
    //   let timer;

    //   return function (...args){
    //     if(timer) clearTimeout(timer);

    //     timer=setTimeout(()=>{
    //       cb(...args);
    //     },d)
    //   }
    // };

    // const debouncedCount=myDebounce(()=>{
    //   triggerCount +=1;
    //   count.innerHTML=triggerCount;
    // },800);

    // btn.addEventListener("click",()=>{
    //   btnPress.innerHTML=++pressedCount;
    // })

    // debouncedCount();


  //  throttle polyfill

    // const btn =document.querySelector(".increment_btn");
    //   const btnPress =document.querySelector(".incremenet_pressed");
    //   const count =document.querySelector(".incremenet_count");

    //   var pressedCount=0;
    //   var triggerCount=0;
       
    //   let start=new Date().getTime();
    
    //   const myThrottle=(cb,d)=>{
    //   let last=0;

    //   return (...args)=>{
    //    let now=new Date().getTime();
    //    if(now -last <d) return;

    //    last=now;
    //    return cb(...args);
    //   };
    // };

    // var throttled =myThrottle(()=>{
    //   triggerCount +=1;
    //   count.innerHTML=triggerCount;
    // },1000)

    // btn.addEventListener("click",()=>{
    //   btnPress.innerHTML=++pressedCount;
    //   const now=new Date().getTime();
    //   const seconds=(now-start)/1000;
    //   console.log(seconds.toFixed());
    //   throttled();
    // })

    // myThrottle();


    //Q  Event Propogation

    // suppose a div have form inside it, and fotm have button.
    //then if we trigger event on button(button clicket) menas we are clicking on form and div alos,so event will triggered on form and div also if they have.   so which event will trigger first , button form, or div, 
    //so deciding this sequesnce, when and  in which direction event it will trigger, it called vent propogation.
    

    //what is event bubbling? (bubble go from bottom to top)
    //in bubbling event will trigger from bottom up.    
     //(here if you click on button all 3 event on button, form, div will trigger. ifclick on form  frm and div will trigger. like that..)
    // const div =document.querySelector("div");
    // const form=document.querySelector("form");
    //  const button=document.querySelector("button");


    //  div.addEventListener("click",function(){
    //   alert("div");
    //  });

    //  button.addEventListener("click",function(){
    //   alert("button");
    //  });

    //  form.addEventListener("click",function(){
    //   alert("form");
    //  });

    //Q event which do not bubble names:
    //focus, blur, load unload,scroll,mouseenter,mouseleave,submit,reset,error

//Q event.target vs this.target vs event.current

// const div =document.querySelector("div");
// const form=document.querySelector("form");
// const button=document.querySelector("button");

// div.addEventListener("click",func);
// button.addEventListener("click",func);
// form.addEventListener("click",func);


// function func(event){   
//    alert("currentTarget = " + event.currentTarget.tagName);
// }


// function func(even){
//   alert("currenTargte ="+ event.currentTarget.tagName+",targte =" + event.target.tagName);
// }

// function func(even){    //this.target works same  as  event.currentTraget. (read defination)
//   alert("currenTargte ="+ event.currentTarget.tagName+",targte =" + event.target.tagName + ", this="+ this.tagName);
// }


//Q What is event capturing /Tickling
//evn will fire fromtop to bottom. 

// const div =document.querySelector("div");
// const form=document.querySelector("form");
// const button=document.querySelector("button");

// div.addEventListener(
//   "click",
//   function(){
//     alert("div");
//   },
//   {
//     capture:true,   //this object will add event capturing  , if not added suppose on form it didnt added so it will not d capture
//   }
// );

// button.addEventListener(
//   "click",
//    function(){
//   alert("button");
// },
// {
//     capture:true,
//   }
// );

// form.addEventListener(
//   "click", function(){
//   alert("form");
// },
// {
//     capture:true,
//   }
// )


//Q How to stop propogation or capturing

// const div =document.querySelector("div");
// const form=document.querySelector("form");
// const button=document.querySelector("button");

// div.addEventListener("click",function(e){
//     e.stopPropagation();   // so this e.stoppropogation will stop bubbling ,if added on all then it will stop at all
//     alert("div");
//   }
// );

// button.addEventListener(
//   "click",
//    function(e){
//     e.stopPropagation();   
//   alert("button");
// }
// ),

// form.addEventListener(
//   "click", function(e){
//     e.stopPropagation();    // if we want propogation should happen from form, so we can remove that from  there.
//   alert("form");
// }
// );


 //** What is Event Deligation?

 //Adding event to parent element instead of adding it on descendant elements, suppose in div have many items, we have to kepp event on click on all so keeping one by one wil make page heavy .

 // Op Q
 //re form should trigger first then button then div,   even when clicked on button:


const div =document.querySelector("div");
const form=document.querySelector("form");
const button=document.querySelector("button");

div.addEventListener("click", function(event){
  alert("div");
});

form.addEventListener("click", function (event){
  alert("form");
},
{capture:true});

button.addEventListener("click", function(event){
  alert("button");
})

// if we clicked on button, it go to form--> button--> div

//Q create mdal which will close after clicking on negative space. i.e. space ouside of modal. 13th vdo last 