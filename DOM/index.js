// document.querySelector("#heading").innerHTML = "Welcome to JavaScript";

// let id = document.querySelector("#test")
// id.innerHTML = "Sindhu"

// let button = document.querySelector('#btn')

// document.addEventListener("click", ()=>{
//   document.querySelector('#demo').innerHTML = "button clicked"
// });

// let showMessage=()=>{
//     document.querySelector('#demo').innerHTML='sindhu'
// }

// function showMessage(event) {
//     event.preventDefault();
//     document.querySelector('#btn').innerText = 'submitted'
// }

// let welcome = ()=>{
//     alert("welcome to my site")
// }

// Template Literals
// let name = "Anushka";
// let age = 22;

// console.log(`My name is ${name} and My age is ${age} years old`);

// let num = [1,2,3,4,5]

// let [a,b,c,d,e] = num

// console.log(`${a},${b},${c},${d},${e}`)


// let student = { 
//     a: "sindhu",
//     b:  22,
//    c: "BCA"

// };
// let {a,b,c} = student

// console.log(a,b,c)

// let a =[1,2,3,4,5]
// let b = [...a, 2, 9, 8]
// console.log(b)


function add(...num){
    return num.reduce((a,b)=>{
        return a+b
    },0)

}
console.log(add(1,2,3,4))