let axios = require('axios');
let object_api= "https://api.restful-api.dev/objects";

async function getObjects(){
    try {
        let response = await fetch(object_api+"?&id=11");
        let data = await response.json();
        if(data.length === 0){
         let res=await axios.post("https://api.restful-api.dev/objects",{id:'14',name:"i phone 17 pro max",data:{capacity:"2TB",color:"black"}});
            console.log("New object added",res.data);
        }
        console.log("Here is the data",data);
    } catch (error) {
        console.log("Error: ", error);
    }
}
getObjects();