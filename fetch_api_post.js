let a ={
    name:"Aman",
    age:25,
    city:"Ahemadabad"
};


async function run()
{
    try
    {

            const res=await fetch("https://jsonplaceholder.typicode.com/users",{
            method:'POST',
            headers:{
                'Content-type':'application/json',
                'Accept':'application/json'
            },
            body:JSON.stringify(a)
        });

        let jsondata = await res.json();
        console.log(jsondata);
        
    }catch(error){
        console.log(error);
    }
}


run();