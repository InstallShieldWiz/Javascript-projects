let msg = "Hello world, a lesson in recursion";

let maxNum = prompt("Please enter a number");


function recallmsg(msg, maxNum) {
    let count = 1;
   
    while (count < maxNum) {
        console.log(msg + "count:" + count);
        recallmsg(msg);
        ++count;
    }
    
};

recallmsg(msg, maxNum); 