let arr = [1, 2, 3, 4, 5, 6]

// let result = arr.map(x=>x*2);
// let result = arr.map(function(x){
//    return x*2;
// });

// console.log(result)


// let result = arr.filter(x=>x%2==0)
// console.log(result)


let result = arr.reduce((a, b)=>{
   return a + b;
},0);

console.log(result)