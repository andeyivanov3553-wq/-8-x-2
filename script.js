// let i=0
// while (i<5){
//     console.log(++i);
// }
// for(let i=2;i<10;++i){
//     console.log(i);
    
// }
let b1=document.querySelector(".b1")
let numbers=document.querySelector(".numbers")
b1.addEventListener ("click",function(){
    let min=document.querySelector(".i-1")
    let max=document.querySelector(".i-2")
    numbers.innerHTML=""
    min.value=parseInt(min.value)
    max.value=parseInt(max.value)
    for(let i=min.value; i<=max.value; i++){
        numbers.innerHTML+=i+"<br>"
    }
})

