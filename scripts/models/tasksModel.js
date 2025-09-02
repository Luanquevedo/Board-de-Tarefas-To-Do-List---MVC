var Model = (function () { // use "var" pra ficar global
    var tasks = [
        { id: 1, label: 'frontend', description: 'Implementar tela', createdAt: new Date('2024-08-21'), status: false },
        { id: 2, label: 'backend', description: 'Criar endpoint', createdAt: new Date('2024-08-21'), status: false },
        { id: 3, label: 'ux', description: 'Implementar protótipo', createdAt: new Date('2024-08-21'), status: false }
    ];

    var storageKey = 'tasks';

    function save() { localStorage.setItem(storageKey, JSON.stringify(tasks)); }
    function load() {
        var stored = localStorage.getItem(storageKey);
        if (stored) tasks = JSON.parse(stored).map(t => ({ ...t, createdAt: new Date(t.createdAt) }));
    }

    function addTask(description, label) {
        var newTask = { id: Date.now(), description, label, createdAt: new Date(), status: false };
        tasks.push(newTask);
        save();
        return newTask;
    }

    function toggleTaskStatus(id) {
        var task = tasks.find(t => t.id === id);
        if (task) {
            task.status = !task.status;
            save();
            return task;
        }
    }

    function getTasks() { return tasks; }
    function getCompletedCount() { return tasks.filter(t => t.status).length; }

    return { load, addTask, toggleTaskStatus, getTasks, getCompletedCount };
})();
