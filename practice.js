let input = document.querySelector("#input");
let btn = document.querySelector("#btn");
let ul = document.querySelector("#list");


 function task(){
    if(input.value.trim() ===""){
    
        return;
    }
   let li = document.createElement("li");
      let deletebtn = document.createElement("button");
        deletebtn.innerText="Delete";
        deletebtn.classList.add("deletebtn");
    li.innerText=input.value;
    li.appendChild(deletebtn);
    ul.appendChild(li);
    input.value = "";
    }

btn.addEventListener("click",function(){
   

    
    task();
   
    
});

ul.addEventListener("click" , function(e){
    if(e.target.tagName === "LI")
{
        e.target.classList.toggle("done");
}
else if (e.target.tagName === "BUTTON")
{
    e.target.parentElement.remove();
}

});
input.addEventListener("keydown" , function(e){
    if(e.key === "Enter")
         task();

});