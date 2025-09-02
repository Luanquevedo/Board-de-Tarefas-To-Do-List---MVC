var Controller = (function () {
    var form = document.getElementById('register_Section');
    var taskNameInput = document.getElementById('task_Name');
    var taskLabelInput = document.getElementById('task_Label');

    function init() {
        Model.load();
        renderTasks();
        form.addEventListener('submit', handleAddTask);
    }

    function renderTasks() {
        View.clearTasks();
        Model.getTasks().forEach(task => View.createTaskItem(task, handleToggleTask));
        View.updateCompletedCount(Model.getCompletedCount());
    }

    function handleAddTask(e) {
        e.preventDefault();
        var desc = taskNameInput.value.trim();
        var label = taskLabelInput.value.trim();
        if (!desc || !label) return;
        Model.addTask(desc, label);
        renderTasks();
        taskNameInput.value = '';
        taskLabelInput.value = '';
    }

    function handleToggleTask(id, descriptionEl, buttonEl) {
        var updatedTask = Model.toggleTaskStatus(id);
        if (!updatedTask) return;

        if (updatedTask.status) {
            descriptionEl.classList.add('completed_Item');
            buttonEl.classList.add('completed');
            buttonEl.innerHTML = '<img src="./assets/Vector.svg" alt="Concluído">';
        } else {
            descriptionEl.classList.remove('completed_Item');
            buttonEl.classList.remove('completed');
            buttonEl.textContent = 'Concluir';
        }
        View.updateCompletedCount(Model.getCompletedCount());
    }

    return { init };
})();
