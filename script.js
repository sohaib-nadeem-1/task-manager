let box = document.querySelector(".box");
let userInput = document.querySelector(".form-field");
let btn1 = document.querySelector(".btn-1");
let error = document.querySelector(".error");
let form = document.querySelector("#user-input")


 

form.addEventListener("submit",function(e){
    e.preventDefault();
  const uservalue = e.target.querySelector("input").value;
  if(uservalue == "" ){
       error.textContent= "Enter a valid Task";
       alert("Error")
    }
    else if (uservalue.length <= 3) {
        error.textContent = "Invalid Task";
        alert("Task must be greater than 4 words")
    }
    else{
       error.textContent= "";
       
let tasks = document.querySelector(".form-field").value
let cardP = document.querySelector(".card-p")
let card = document.createElement("div");
card.classList.add("card")
let tasK = document.createElement("p");
tasK.classList.add("task");
tasK.textContent = tasks;
let status = document.createElement("p");
status.textContent = "Pending...";
let btn2 = document.createElement("button");
btn2.classList.add("btn-2");
btn2.textContent = "Mark as completed";
btn2.addEventListener("click",function(){
    status.remove();
   
    card.style.background = "linear-gradient(135deg, #8b6f47 0%, #6b5638 100%)";
    card.style.border = "2px solid #dbc2a6";
    card.style.boxShadow = "0 8px 16px rgba(219, 194, 166, 0.4)";
    card.style.transform = "scale(1.02)";
    card.style.transition = "all 0.3s ease";
     alert("Task Completed");
})


let btn3 = document.createElement("button");
btn3.classList.add("btn-3");
btn3.textContent = "Delete";
btn3.addEventListener("click",function(){
    card.remove();
    alert("Task Removed")
})


card.appendChild(tasK);
card.appendChild(status);
card.appendChild(btn2);
card.appendChild(btn3);

cardP.appendChild(card);
box.appendChild(cardP);



    }
 e.target.reset();



})



  
