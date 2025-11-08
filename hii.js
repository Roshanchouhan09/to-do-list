 //select dom elements
 const todoInput = document.getElementById('todo-input')
 const addBtn = document.getElementById('add-btn')
 const listContainer = document.getElementById('todo-list')


 //try to load saved todos from local storage
 const saved = localStorage.getItem('todos');
  let todos = saved ? JSON.parse(saved) : [];


  function savetodos() {
    //saved current todos to local storage
    localStorage.setItem('todos', JSON.stringify(todos));
  }


  //create a dom node for a todo object and append it to the list container
  function creatTodoNode(todo,index) {
    const li = document.createElement('li');


  //checkbox to toggle completion 
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener('change', () => {
      todo.completed = checkbox.checked;


      //todo:visual feedback: strike-through when completed
      textspan.style.textDecoration = todo.completed ? 'line-through' : 'none';
      savetodos();
    })


    //text of the todo
    const textspan = document.createElement('span');
    textspan.textContent = todo.text;
    textspan.style.margin = '0 10px';
    if (todo.completed) {
      textspan.style.textDecoration = 'line-through';
    }


    //add double-click evevt listerner to edit todo
    textspan.addEventListener('dblclick', () => {
      const newText = prompt('Edit todo:', todo.text);
      if (newText !== null) {
        todo.text = newText.trim();
        textspan.textContent = todo.text;
        savetodos();
      }
    })


    //delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
      todos.splice(index, 1);
      renderTodos();
      savetodos();
    })


    //append elements to the li
    li.appendChild(checkbox);
    li.appendChild(textspan);
    li.appendChild(deleteBtn);
    return li
  }

  
  function renderTodos() {
    //clear current list
    listContainer.innerHTML = '';
    //recreate list items
    todos.forEach((todo, index) => {
      const todoNode = creatTodoNode(todo,index);
      listContainer.appendChild(todoNode);
    });
  }
  

  function addTodo() {
    const text = todoInput.value.trim();
    if (!text){
      return
  }

  //push new todo to the list
    todos.push({ text: text, completed: false });
    todoInput.value = '';
    renderTodos();
    savetodos();
  }

  //attach event listener to the add button
  addBtn.addEventListener('click', addTodo);

