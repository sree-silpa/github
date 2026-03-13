let a= document.getElementById("one");
a.innerHTML="welcome to cse";
a.classList.add("change");

setTimeout(function() {
    a.innerHTML = "rrr";
},4000);
a.addEventListener("mouseover",function(){
     a.innerHTML = "event: Mouse Over";
});
a.addEventListener("mousedown",function(){
    a.innerHTML="event: Mouse Down";
});
