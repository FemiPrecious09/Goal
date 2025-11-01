const input = document.querySelector(".input");
const time = document.querySelector(".date");
const errors = document.querySelector(".error");
const addBtn = document.querySelector(".add-btn");
const tbody = document.querySelector(".tbody");
const table = document.querySelector(".table");
const Data = JSON.parse(localStorage.getItem("longtermData")) || []
const checkboxState = JSON.parse(localStorage.getItem("longtermCheckbox")) || [];

const today = new Date()
const formatted = today.toISOString().split('T')[0];
function addData(){
  const tasks = document.querySelector(".tasks");
  let html = ""
  Data.forEach((item,index) =>{
    let checkState = (checkboxState[index]) ? "Completed": "ongoing"
    html += `
      <div class="input-flex">
        <input type="checkbox" class="check" data-index=${index}>
        <span>${item.task}</span>
      </div>
      <div>${formatted}</div>
      <div>${item.time}</div>
      <div class="select">
        <select>
          <option>A</option>
          <option>B</option>
          <option>C</option>
          <option>D</option>
          <option>E</option>
        </select>
      </div>
      <div>${checkState}</div>
      <div class="action-flex">
        <button class="edit-btn" data-index=${index}>Edit</button>
        <button class="del-btn" data-index=${index}>Delete</button>
      </div>
    `
  })
  tasks.innerHTML = html;
  handleDelete()
  handleEdit()
  handleCompleted()
  handleTypeChange()
  saveData()
}
addData()
if(Data.length === 0){
  tbody.style.display = "block";
}else{
  tbody.style.display = "none";
  table.style.height ="auto";
}
addBtn.addEventListener("click", ()=>{
 const inputValue = input.value;
 const timeValue = time.value;
 if(inputValue !=="" && timeValue !==""){
  Data.push({
    task: inputValue, 
    time : timeValue
  });
  console.log(Data);
  input.value = "";
  time.value = "";
  checkboxState.push(false)
  tbody.style.display = "none";
  table.style.height ="auto";
  addData()
 }else if(inputValue === ""){
  errors.innerHTML = "The Input Field is empty"
  errors.style.display = "block"
  setTimeout(()=> (errors.style.display = "none") , 2000)
 }else{
  errors.innerHTML = "Time is required"
  errors.style.display = "block"
  setTimeout(()=> (errors.style.display = "none") , 2000)
 }
})

input.addEventListener("keypress", (e)=>{
 if(e.key == "Enter"){
  addBtn.click();
 }
})


function handleDelete() {
  document.querySelectorAll(".del-btn").forEach((del) => {
    del.addEventListener("click", () => {
      const index = del.dataset.index;
      Data.splice(index, 1);
      checkboxState.splice(index, 1);
      saveData();
      addData();
    });
  });
  if(Data.length === 0){
    tbody.style.display = "block";
    table.style.height ="200px";
  }else{
    tbody.style.display = "none";
    table.style.height ="auto";
  }
}

  // EDIT
function handleEdit() {
  document.querySelectorAll(".edit-btn").forEach((edit) => {
    edit.addEventListener("click", () => {
      const index = edit.dataset.index;
      const newTask = prompt("Edit task:", Data[index].task);
      if (newTask && newTask.trim() !== "") {
        Data[index].task = newTask.trim();
        saveData();
        addData();
      }
    });
  });
}
function handleCompleted(){
  const checkboxes = document.querySelectorAll(".check");
    checkboxes.forEach((checkbox, index) => {
      checkbox.checked = checkboxState[index];
      checkbox.addEventListener("change", () => {
        checkboxState[index] = checkbox.checked;
        saveData();
        addData();
      });
    });
}
function saveData() {
  localStorage.setItem("longtermData", JSON.stringify(Data));
  localStorage.setItem("longtermCheckbox", JSON.stringify(checkboxState));
}
function handleTypeChange(){
  const selectArray = JSON.parse(localStorage.getItem("longtermselectItem")) || []
  const select = document.querySelectorAll(".select select");
   select.forEach((elect,index)=>{
    if(selectArray[index]){
      elect.value = selectArray[index];
    }else{
      selectArray[index] = elect.value;
    } 
  })
  localStorage.setItem("longtermselectItem", JSON.stringify(selectArray));

  select.forEach((elect,index)=>{
    elect.addEventListener("change",()=>{
      selectArray[index] = elect.value; 
      localStorage.setItem("longtermselectItem", JSON.stringify(selectArray));
      handleTypeChange()
    })
    
  })
  console.log(selectArray);
}