//PUT - update full of object - example - change all user info
//PATCH - update specific feilds - example - chage only email

async function run()
{
    try{
            
        const res = await fetch("https://jsonplaceholder.typicode.com/users/1",{
            method:'PATCH',
            headers:{
                'Content-type':'application/json',
                'Accept':'application/json'
            },
            body:JSON.stringify({
                age:25
            })
        });

        let jsondata = await res.json();
        console.log(jsondata);

    }catch(error){
        console.log(error);
    }
}

run();