console.log("A");
setTimeout(() => {
    console.log("B");
}, 2000);
setTimeout(() => {
    console.log("Hello");
},0);
console.log("C");
const promise = new Promise((resolve, reject) => {
    const sucess = true;
    if(sucess){
        resolve("Done");
    }   
    else{
        reject("Error");
    }
});
promise.then(res => {console.log(res)})
.catch(err => {console.log(err)});
// Event Loop
// 1st Call Stack: A, C, Promise
// 2nd MAcrotask Queue: Hello, B
//  3rd Microtask Queue: Done