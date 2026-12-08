// let result = (a, b)=>{
//     return (a+b)
// }

// console.log(result(10, 20))


// result = a => a*a;

// console.log(result(5))


let student = {
    name: "Rahul",

    show: function() {
       
        console.log(this.name);
         greet = () => {
        console.log(this.name);
    }
    greet();
    },

   
};

student.show();