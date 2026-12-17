async function getNewJoke() {
    try{

        const response  = await fetch ("https://v2.jokeapi.dev/joke/Any?type=twopart");

        //json data ko js object me convert kiya
        const data = await response.json();

        //Jab hum API ko request bhejte hain, toh API humein response ke saath ek HTTP Status Code bhi deti hai.
        //  Hum check karna chahte hain ki request successfully complete hui ya nahi.
         console.log(response.status , response.statusText);

         //response.ok ek Boolean value return karta hai.
         //true → HTTP status 200–299 ke beech hai.
         //false → HTTP status 200–299 ke beech nahi hai.
         if(!response.ok){
            throw new Error ("API Request failed");
         }

        
         document.getElementById("setup").innerText = data.setup;
         document.getElementById("delivery").innerText = data.delivery;


      
    }catch(e){
        console.log(e.message);   
    }finally{
        console.log("api calling done")
    }
}