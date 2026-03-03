
async function run()
{
    try
    {
        const res = await fetch("https://jsonplaceholder.typicode.com/users/1",{
            method:'DELETE'
        });
        console.log("Data was deleted");
    }
    catch(error){
        console.log(error);
    }
}
run();
