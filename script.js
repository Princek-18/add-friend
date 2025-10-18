var add=document.querySelector("#addfriend")
var star=document.querySelector("h4")
var rem=document.querySelector("#remove")
var car=document.querySelector("#card")
var love=document.querySelector("i")
add.addEventListener("click",function(){
    star.innerHTML="FRIEND"
    star.style.color="green"
})

rem.addEventListener("click",function(){
    star.innerHTML="STRANGER"
    star.style.color="red"
})
car.addEventListener("dblclick",function(){
love.style.transform = 'translate(-50%,-50%) scale(1)';
love.style.opacity = 0.8
setTimeout(function(){
   love.style.transform = 'translate(-50%,-50%) scale(0)';
  },1000);
setTimeout(function(){
   love.style.transform = 'translate(-50%,-50%) scale(0)'
  },2000);
})

