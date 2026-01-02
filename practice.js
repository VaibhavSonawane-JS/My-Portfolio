// let age=prompt("what is your age?");

// age=Number.parseInt(age);


// if(age>10&&age<20){
//     console.log("age lies in between 10 and 20")
// }


// let day="Monday";

// switch(day){
// case "Sunday":console.log("Today is Sunday");

// case "Monday":console.log("Today is Monday")
// break;
// case "Tuesday":console.log("Today is Tuesday");
// }


// let num=11;

// if(num%2===0&&num%3===0){
//     console.log("number is divisilble by 2 and 3");
// }
// else{
//     console.log("number is not divisible")
// }


// let num=9;
// if(num%2===0||num%3===0){
//     console.log("number is divisible by 2 or 3");
// }
// else{
//     console.log("its not divisible");
// }

// let age=1;

// let result =age>=18?"you can drive":"you can not drive";

// console.log(result);

//factorial

// let num =prompt("enter the number for factorial");

// num=Number.parseInt(num);
// let fact=1;

// for(let i=1; i<=num;i++){

// fact=fact*i;
// console.log(i,'*');
// }
// console.log(fact);


// let obj={
//     hary:89,
//     shubh:70,
//     shiv:91
// }
// for(let a in obj){
//     console.log(a);
// }
// for(let a in obj){
//     console.log("Marks of"+a+"are "+obj[a]);
// }

// for(let a of  "Harry"){
//     console.log(a);
// }


//use for loop to print string

/*let name="Harry";
for (let i=0;i<name.length;i++){
     console.log(name[i]);
}
console.log(typeof(name)) */


//num.sort(compare)   to sort array

// let compare=(a,b)=>{
//     return a-b;            //to sort it ascending.   b-a descending. 
// }

// let marks={
//      harry:78,
//      roshan:50,
//      vaibhav:60
// }

// for(let i=0;i<Object.keys(marks).length;i++){

//      console.log(Object.keys(marks)[i],marks[Object.keys(marks)[i]]);
// }


// for(let i in obj){
//      console.log(i,":",obj[i]);
// }


// let correctnum= 13;
// let i;

// while(i!=correctnum){
//      i=prompt("Enter a number and try again:");
// }
// console.log("Correct number");

// const mean=(a,b,c,d)=>{

//     return (a+b+c+d)/4

// }

// console.log(mean(1,4,5,6));

// const sentence = "The quick brown fox jumps over the lazy dog.";
// const word="Here";

// console.log(sentence.startsWith("brown",10));


// let name="VAIBHAV";
// console.log(name.toLowerCase());
// console.log(name.replace("H","h",4));

// to extract amount from string and convert in number
// let str2="The amount is 1000";
// let amount = Number.parseInt(str2.slice(14));

// console.log(typeof(amount));

// let num=[1,2,3,4,5];
// let num_more=[11,12,13,14,15];
// let num_even_more=[21,31,41,51];

// let newarray=num.concat(num_more,num_even_more);
// console.log(newarray);
//  let new1=num.join("_")
//  console.log(new1);

 // let num=[10,20,30,40,90];
//   num.splice(1,2,4,5,6)
//   console.log(num);

// console.log(num.splice(1,2,2));
// console.log(num)

 //let num=[10,20,30,40,50,60];

// for(let i=0;i<num.length;i++){
//      console.log(num[i]);
// }

// num.forEach((ele)=>{
//      console.log(ele);
// })

// let name="Harry";
// let arr=Array.from(name);
// console.log("arr")

// for(let a of num){
//      console.log(a);
// }

// for(let b in num){
//      console.log(b);
// }

// let a= num.map((value,index,array)=>{
//      console.log(value,index,array);
//      return value+1;
     
// });

// console.log(a);

//let num=[3,12,15,6,19,9];
// let a=num.filter((value)=>{
//      return value<10;
// })
// console.log(a);
// let num=[10,20,40,30]
// let avg=num.reduce((prev,curr)=>{
//      return (prev+curr);
// })

// console.log(avg/2);

// let nums=[1,5,6,8];
//  let number;
// while(number!=0){
//      number=prompt("Enter values to store in array:");
//      number=Number.parseInt(number);
//      nums.push(number);   
// }
// console.log(nums);

// do{
//      number=prompt("Enter values to store in array:");
//      number=Number.parseInt(number);
//      nums.push(number);   
// }while(number!=0);
// console.log(nums);

// let nums=[12,10,56,78,90,30];
// let divisible=nums.filter((value)=>{
//      return value%10==0;

// })
// console.log(divisible);

// let nums=[1,2,3,4,5,6];

// let sqr=nums.map((a)=>{
// return a*a;
// })
// console.log(sqr);

// let fact= nums.reduce((prev,curr)=>{

//      return prev*curr;
// })
// console.log(fact);

//practie

// let fact=1;
// let number=6;
// for(let i=1;i<=number;i++){
//      fact=i*fact;
// }
// console.log(fact);

//vid 29
// let age=prompt("Enter yoour age:");
// age=Number.parseInt(age);
// let ageconfirm=confirm("DO ypu want to set age again?")
// if(ageconfirm){
     
//      age=prompt("Enter your age again") 
     
//       if(age>18){
//           console.log("you can dive");
//      }
//      else if(age<18){
//           console.log("you cannot drive")
//          }
// }
// else{
//      if(age<0){
//           console.error("enter valid age");
//      }
//      else if(age>18){
//           console.log("you can dive");
//      }
//      else{
//           console.log("you cannot drive")
//          }

// }

// let colour=prompt("enter the color name:");

// document.body.style.background=colour;

// let number=prompt("Enter your number:");
// number=Number.parseInt(number);

// if(number>4){
//     location.href="https://google.com"
// }


// gws
// let userchoice=prompt("Select G or W or S");

// let input=["G","W","S"];
// let compchoice=input[(Math.floor(Math.random()*input.length))];

// if(userchoice===G&&compchoice===G){
//      alert("Draw");
//      prompt("Try again selecting a number:")
// }

// if(userchoice===G&&compchoice===W){
//      alert("Comp win");
// }
// else if (userchoice===G&&compchoice===S){
//      alert("You win");
// }
// else if (userchoice===S&&compchoice===W){
//      alert("You win");
// }
// else if (userchoice===S&&compchoice===G){
//      alert("comp win");
// }
// else if (userchoice===W&&compchoice===G){
//      alert("You win");
// }
// else if (userchoice===W&&compchoice===S){
//      alert("comp win");
// }

