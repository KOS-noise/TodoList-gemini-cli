document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoTitleInput = document.getElementById('todo-title');
    const todoDescriptionInput = document.getElementById('todo-description');
    const todoList = document.getElementById('todo-list');

    // 로컬 스토리지에서 Todo 목록 불러오기
    const getTodos = () => {
        const todos = localStorage.getItem('todos');
        return todos ? JSON.parse(todos) : [];
    };

    // Todo 목록을 로컬 스토리지에 저장하기
    const saveTodos = (todos) => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    // Todo 항목 삭제하기
    const deleteTodo = (id) => {
        let todos = getTodos();
        todos = todos.filter(todo => todo.id !== id);
        saveTodos(todos);
        renderTodos();
    };

    // Todo 목록을 화면에 렌더링하기
    const renderTodos = () => {
        const todos = getTodos();
        todoList.innerHTML = ''; // 목록 초기화

        if (todos.length === 0) {
            todoList.innerHTML = '<li>등록된 Todo가 없습니다.</li>';
            return;
        }

        todos.forEach(todo => {
            const li = document.createElement('li');
            li.setAttribute('data-id', todo.id);

            // 헤더 (제목 + 삭제 버튼)
            const itemHeader = document.createElement('div');
            itemHeader.classList.add('todo-item-header');

            const titleSpan = document.createElement('span');
            titleSpan.textContent = todo.title;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '삭제';
            deleteBtn.classList.add('delete-btn');
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // li의 클릭 이벤트가 실행되지 않도록 함
                deleteTodo(todo.id);
            });

            itemHeader.appendChild(titleSpan);
            itemHeader.appendChild(deleteBtn);

            // 상세내용
            const descriptionP = document.createElement('p');
            descriptionP.classList.add('todo-description');
            descriptionP.textContent = todo.description || '상세 내용이 없습니다.'; // 내용이 없으면 기본 텍스트

            li.appendChild(itemHeader);
            li.appendChild(descriptionP);

            // 제목 클릭 시 상세내용 토글
            li.addEventListener('click', () => {
                li.classList.toggle('expanded');
            });
            
            todoList.appendChild(li);
        });
    };

    // 폼 제출 이벤트 처리
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = todoTitleInput.value.trim();
        const description = todoDescriptionInput.value.trim();

        if (title === '') {
            alert('제목을 입력해주세요.');
            return;
        }

        const todos = getTodos();
        const newTodo = {
            id: Date.now(),
            title: title,
            description: description,
        };

        todos.push(newTodo);
        saveTodos(todos);

        todoTitleInput.value = '';
        todoDescriptionInput.value = '';

        renderTodos();
    });

    // 초기 Todo 목록 렌더링
    renderTodos();
});
