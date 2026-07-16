////////Q1/////////////////////////////////////////////
// let x = Number("123")
// x += 7;
// console.log(x);
/////////Q2////////////////////////////////////////////
// const val=0;                      //first answer
//  if (!val) {
//          console.log("invalid")
//     }
/////
// function isFalsy(x) {          //another answer using function
   
//     if (!x) {
//         console.log("invalid")
//     }
//  else {
//         console.log("valid")
//     }
// }
// isFalsy(0)
// isFalsy(5)
////////////Q3///////////////////////////////////////////
// for(let i=1; i<=10; i++ )
// {
//     if(i % 2 === 0)
//     {
//         continue;
//     }
    
//         console.log(i)
  
// }
///////////Q4//////////////////////////////////////////
// const arr=[1, 2, 3, 4, 5]
// let even=arr.filter(function(item){

//     return item % 2 === 0;
// })
// console.log(even)

//////Q5//////////////////////////////////////////////
// let arr1=[1,2,3]
// let arr2=[4,5,6]
// let arr3=[...arr1,...arr2]
// console.log(arr3)

////////Q6/////////////////////////////////////////////
// let day = 5;

// switch (day) {
//   case 1:
//     console.log("Sunday");
//     break;

//   case 2:
//     console.log("Monday");
//     break;

//   case 3:
//     console.log("Tuesday");
//     break;

//   case 4:
//     console.log("Wednesday");
//     break;

//     case 5:
//     console.log("Thursday");
//     break;

//      case 6:
//     console.log("Friday");
//     break;

//      case 7:
//     console.log("Saturday");
//     break;


//   default:
//     console.log("Invalid day");
// }

//////Q7//////////////////////////////////////////////////
// const arr=["a", "ab", "abc"]
// let arrLengths=arr.map(function(item){
//     return item.length;
// })
// console.log(arrLengths)

/////Q8//////////////////////////////////////////////////

// function isDivisibleBy3And5(num){
  
//         if (typeof num ==="number" && num % 3===0 && num % 5===0  )
// {
//     console.log("Divisible by both")
// }
// else{
//     console.log("not Divisible by both")
// }
//     }

// isDivisibleBy3And5(15)

/////////Q9/////////////////////////////////////////

// const square=(num)=> num*num

// console.log(square(3))

////////Q10////////////////////////////////////////////
//  const person = {name: 'John', age: 25}
// function objectDestruct(obj){
// return `'${obj.name} is ${obj.age} years old'`
// }

// console.log(objectDestruct(person))

/////////another solution

//  const person = {name: 'John', age: 25}
// function objectDestruct({name,age}){
// return `${name} is ${age} years old`
// }

// console.log(objectDestruct(person))


///Q11////////////////////////////////////////////////////

// function sum(...nums){
// console.log(nums)
//     let res=0;
//     nums.forEach((value)=>{
//         res+=value;
//     })
//     return res;

// }

// console.log(sum(1,2,3,4,5))


//Q12//////////////////////////////////////////////////////


// function successMessage() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve('Success');
//         }, 3000);
//     });
// }
// successMessage().then((message) => {
//     console.log(message);
// });

/////Q13///////////////////////////////////////////////////////

// function arrLargestNum(arr){
// console.log(Math.max(...arr))
// }

// let arr=[1, 3, 7, 2, 4]
// arrLargestNum(arr)

//another solution

// function arrLargestNum(arr){
//     let current=arr[0]
//     arr.forEach(element => {
//         if(element>current)
//         {
//             current=element
//         }
    
//     });

//     return current;
// }
//  let arr=[1, 3, 7, 2, 4]
// console.log(arrLargestNum(arr))

////Q14/////////////////////////////////////////////////

// const user={ name: "John", age: 30}

// function extractKeys(obj){

// return Object.keys(obj)

// }
// console.log(extractKeys(user))

///////Q15///////////////////////////////////////////////////

// function splitBySpace(str){
// if(typeof(str)=== "string")
//   {
//     return str.split(" ")
//   }  
// else{
//     return "invalid"
// }
// }
// console.log(splitBySpace("The quick brown fox"))
// console.log(splitBySpace(9))


///////////////////////////////////////////////////////////////
