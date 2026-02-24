// 1. Айнымалыларды инициализациялау
const todoForm = document.querySelector('#todo-form');
const todoInput = document.querySelector('#todo-title'); // ID түзетілді
const todoDesc = document.querySelector('#todo-desc');
const todoCategory = document.querySelector('#todo-category');
const todoList = document.querySelector('#todo-list');
const filterButtons = document.querySelectorAll('.filter-btn');

let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'All'; // Қазіргі сүзгіні сақтау үшін

// 2. Тапсырманы көрсету функциясы
function renderTodos(filter = currentFilter) {
    currentFilter = filter;
    todoList.innerHTML = ''; 

    const filteredTodos = todos.filter(todo => 
        filter === 'All' ? true : todo.category === filter
    );

    filteredTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <div class="todo-content">
                <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleComplete(${index})">
                <div class="text-group">
                    <strong>${todo.title}</strong> <span class="badge">${todo.category}</span>
                    <p>${todo.description}</p>
                </div>
            </div>
            <div class="actions">
                <button class="edit-btn" onclick="editTodo(${index})">Өңдеу</button>
                <button class="delete-btn" onclick="deleteTodo(${index})">Өшіру</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

// 3. Тапсырма қосу
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTodo = {
        title: todoInput.value,
        description: todoDesc.value,
        category: todoCategory.value,
        completed: false
    };
    todos.push(newTodo);
    saveAndRender();
    todoForm.reset();
});

// 4. Күйді өзгерту
window.toggleComplete = (index) => {
    todos[index].completed = !todos[index].completed;
    saveAndRender();
};

// 5. Өңдеу (Edit) функциясы - Жаңадан қосылды
window.editTodo = (index) => {
    const todo = todos[index];
    const newTitle = prompt("Жаңа тақырып:", todo.title);
    if (newTitle !== null) {
        todos[index].title = newTitle;
        saveAndRender();
    }
};

// 6. Тапсырманы өшіру
window.deleteTodo = (index) => {
    if(confirm("Бұл тапсырманы өшіруге сенімдісіз бе?")) {
        todos.splice(index, 1);
        saveAndRender();
    }
};

// 7. Сүзу логикасы
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTodos(btn.getAttribute('data-category'));
    });
});

// 8. Сақтау және жаңарту
function saveAndRender() {
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos(currentFilter); // Сүзгіні сақтап қалады
}

renderTodos();