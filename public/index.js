// dummy data generator



// frontend js
function getrandom() {
    let rand_arr = [];
      const Name = ["Ram", "Ravin", "Bibek"];
      const language = ["python", "javascript", "c++"]

    for (let index = 0; index < 10; index++) {
        //  random no in range 0-2
        let random_no = Math.floor(Math.random() * 3)
        console.log(random_no);
        let rand_Name = Name[random_no];
        let Boolean = [true, false]
        let rand_language = language[random_no];
        let rand_obj = {
            Name: rand_Name,
            Language: rand_language,
            salary: (Math.floor(Math.random() * 4) + 1) * 1000000,
            Experience: Math.floor(Math.random() * 11) + 1,
            isManager: Boolean[Math.floor(Math.random() * 2)]
        }
        // console.log(`Random obj : ${rand_obj}`);
        
        rand_arr.push(rand_obj);
    }
    console.log(rand_arr);
    return (rand_arr) // returns 10 array of random objs
}

let button = document.getElementById("button");
button.addEventListener("click", async() => {
    
    try{
        // for FRONTEND => BACKEND 
        //  post req handling
        let res = await fetch('/api/submit',{
            method:"POST",
            headers: { "Content-Type": "application/json" }, // tells backend this is JSON
            body:JSON.stringify({userobj:getrandom()})
        })
        // showing that post req has sucess ie printing post request's res.json(which is a sucess massage)
       const postmessage = await res.json();
       console.log(postmessage);

        // for backend=>frontend 
        //  fetching data of message sent from get request : res.json{message:message}
        let response = await fetch('/api/data');
        console.log(response);
        let data= await response.json();
        let message=data.message;
        console.log(data)
        document.getElementById("message").innerHTML=message;
    }
    catch(err){
        console.error("Error fetching data :",err);
    }
})





