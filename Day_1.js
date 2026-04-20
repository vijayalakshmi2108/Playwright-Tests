//learning a promise 
const promise=new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('success!!')   
    }, 3000);
});
promise.then((data) => console.log(data));
async function getData()
{
    return "hello";
}
async function getData()
{
    const data=await Promise.resolve("learning js");
    console.log(data);
}
getData().then((data)=>console.log(data));