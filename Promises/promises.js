const coffieOrder =  new Promise((resolve,reject)=>{
    let order=true;
    setTimeout(() => {
        if(order){
            resolve("Coffie is ready")
        }else{
            reject("Order is not ready")
        }
    }, 5000);
})

coffieOrder
.then((message)=>console.log(message))
.catch((message)=>console.log(message))
.finally(()=>console.log("Thank you for visiting us"))

