var v1=12
const c1=45.7
let l1="Hii"

//normal function
function add(a,b){  //with parameter and with return type
    return a+b
 }
 console.log(add(v1,c1))

 //arrow function
let addd=(a,b)=>{  //with parameter and with return type
    return a+b
}
console.log(addd(465,10));

// Anonymous function
let sum=function(){ //without parameter and without return type
    console.log(10+20)
}
sum()

// Array
let a=["apple","banana","grapes"]
console.log(a)

// SetTimeout [example for the asynchronous function]
console.log("Start")
setTimeout(()=>{
    console.log("delayed message")},2000)
    console.log("Waiting for 2 seconds")
    console.log("End")

//promise
const myPromise=new Promise((resolve,reject)=>{
    let orderplaced=true
    if(orderplaced){
        resolve("Order Success")
    } else {
        reject("Order rejected")
    }
})
console.log(myPromise)
//To return the value from promise it gives the json format,so we need to use then method to get the value from promise.
myPromise.then((value)=>{
    console.log(value)
}).catch((value)=>{
    console.log(value)
}).finally(()=>{
    console.log("Order completed")
})



