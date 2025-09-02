var View = (function () {
    var taskList = document.getElementById('tasks_List');
    var completedCounter = document.getElementById('tasks_Completed');

    function createTaskItem(task, toggleCallback) {
        var li = document.createElement('li');
        li.id = task.id;
        li.className = 'task_List_Item';

        var container = document.createElement('div');
        container.className = 'tasks_Container';

        var description = document.createElement('h2');
        description.textContent = task.description;
        description.className = task.status ? 'description completed_Item' : 'description';

        var info = document.createElement('div');
        info.className = 'tasks_Info';

        var type = document.createElement('p');
        type.className = 'etiqueta';
        type.textContent = task.label;

        var date = document.createElement('p');
        date.className = 'criado';
        date.textContent = `Criado em: ${task.createdAt.toLocaleDateString()}`;

        var button = document.createElement('button');
        button.className = 'task_Complete_btn';
        button.textContent = task.status ? '' : 'Concluir';
        if (task.status) button.innerHTML = '<img src="./assets/Vector.svg" alt="Concluído">';
        button.addEventListener('click', () => toggleCallback(task.id, description, button));

        info.appendChild(type);
        info.appendChild(date);
        container.appendChild(description);
        container.appendChild(info);
        li.appendChild(container);
        li.appendChild(button);
        taskList.appendChild(li);
    }

    function updateCompletedCount(count) {
        completedCounter.textContent = `${count} tarefa${count !== 1 ? 's' : ''} concluída${count !== 1 ? 's' : ''}`;
    }

    function clearTasks() {
        taskList.innerHTML = '';
    }

    return { createTaskItem, updateCompletedCount, clearTasks };
})();
