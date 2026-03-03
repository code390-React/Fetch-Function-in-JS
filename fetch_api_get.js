async function run(){
    let res = await fetch("https://jsonplaceholder.typicode.com/users");
    let jsondata = await res.json();
    console.log(jsondata);
}