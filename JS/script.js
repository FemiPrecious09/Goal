
import {db} from "./firebase.js"

const goalTime = document.querySelector(".goalTime");
const visible = document.querySelector(".visible");
goalTime.addEventListener("click",()=>{
 visible.style.display = visible.style.display === "none" ? "block" : "none"
})

const switchies = document.querySelectorAll(".switch") ;
switchies.forEach((switchy)=>{
 switchy.addEventListener("click",()=>{
  switchy.classList.toggle("change");
  const action = switchy.dataset.action;
  switch(action){
   case "light-mode": document.body.classList.toggle("light-mode");
   break;
   default: 
   console.log("No action defined for", action);
   break;
  }
 })
})
console.log("DB object:", db);