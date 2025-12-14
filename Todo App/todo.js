let todoList = [
  { item: "Go to College", dueDate: "4/10/2004" },
  { item: "Drink Milk", dueDate: "4/10/2004" },
];
displayItems();
function addTodo() {
  let inputElement = document.querySelector("#todo-input");
  let dateElement = document.querySelector("#todo-date");
  let todoItem = inputElement.value;
  let dateItem = dateElement.value;
  todoList.push({item : todoItem,dueDate:dateItem});
  inputElement.value = " ";
  dateElement.value='';
  displayItems();
}

function displayItems() {
  let containerElement = document.querySelector(".todo-container");

  let newHtml = '';
  for (let i = 0; i < todoList.length; i++) {
    let {item,dueDate}=todoList[i];
    newHtml += `
   
    <span>${item}</span>
    <span>${dueDate}</span>
    <button class="btn-delete" onclick="todoList.splice(${i},1);displayItems();">Delete</button>
    </div>`;
  }
  containerElement.innerHTML = newHtml;

  // displayElement.innerText='';
  // for(let i=0;i<todoList.length;i++){
  //     displayElement.innerText=displayElement.innerText + '\n'+ todoList[i];
  // }
}
