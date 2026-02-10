// Simple client-side authentication + task manager using localStorage
(function() {
    // storage keys
    const USERS_KEY = 'tm_users'
    const CURRENT_KEY = 'tm_current'

    // elements
    const showLoginBtn = document.getElementById('show-login')
    const showRegisterBtn = document.getElementById('show-register')
    const loginForm = document.getElementById('login-form')
    const registerForm = document.getElementById('register-form')
    const authSection = document.getElementById('auth-section')
    const appSection = document.getElementById('app-section')
    const welcomeEl = document.getElementById('welcome')
    const logoutBtn = document.getElementById('logout')
    const taskInput = document.getElementById('task-input')
    const addTaskBtn = document.getElementById('add-task')
    const tasksEl = document.getElementById('tasks')

    // helpers
    function getUsers() {
        return JSON.parse(localStorage.getItem(USERS_KEY) || '{}')
    }

    function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)) }

    function setCurrent(username) { localStorage.setItem(CURRENT_KEY, username) }

    function getCurrent() { return localStorage.getItem(CURRENT_KEY) }

    function clearCurrent() { localStorage.removeItem(CURRENT_KEY) }

    function tasksKey(user) { return `tm_tasks_${user}` }

    function loadTasks(user) { return JSON.parse(localStorage.getItem(tasksKey(user)) || '[]') }

    function saveTasks(user, arr) { localStorage.setItem(tasksKey(user), JSON.stringify(arr)) }

    // UI toggles
    showLoginBtn.addEventListener('click', () => { showLoginBtn.classList.add('active');
        showRegisterBtn.classList.remove('active');
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden') })
    showRegisterBtn.addEventListener('click', () => { showRegisterBtn.classList.add('active');
        showLoginBtn.classList.remove('active');
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden') })

    // register
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault()
        const username = document.getElementById('reg-username').value.trim()
        const password = document.getElementById('reg-password').value
        if (!username || !password) { alert('Enter username and password'); return }
        const users = getUsers()
        if (users[username]) { alert('Username already exists'); return }
        users[username] = { password }
        saveUsers(users)
        alert('Registered — you can now login')
        registerForm.reset()
        showLoginBtn.click()
    })

    // login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault()
        const username = document.getElementById('login-username').value.trim()
        const password = document.getElementById('login-password').value
        const users = getUsers()
        if (!users[username] || users[username].password !== password) { alert('Invalid credentials'); return }
        setCurrent(username)
        loginForm.reset()
        openAppFor(username)
    })

    // logout
    logoutBtn.addEventListener('click', () => {
        clearCurrent()
        appSection.classList.add('hidden')
        authSection.classList.remove('hidden')
    })

    // tasks
    function renderTasks() {
        const user = getCurrent()
        if (!user) return
        const tasks = loadTasks(user)
        tasksEl.innerHTML = ''
        tasks.forEach(t => {
            const li = document.createElement('li')
            li.className = 'task' + (t.completed ? ' completed' : '')
            li.innerHTML = `
        <div class="left">
          <input type="checkbox" ${t.completed? 'checked': ''} data-id="${t.id}" class="chk" />
          <div>
            <div class="title">${escapeHtml(t.title)}</div>
            <div class="meta">${new Date(t.created).toLocaleString()}</div>
          </div>
        </div>
        <div class="actions">
          <button class="edit" data-id="${t.id}">Edit</button>
          <button class="del" data-id="${t.id}">Delete</button>
        </div>
      `
            tasksEl.appendChild(li)
        })
    }

    tasksEl.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id')
        if (!id) return
        const user = getCurrent()
        const tasks = loadTasks(user)
        if (e.target.classList.contains('del')) {
            const filtered = tasks.filter(t => String(t.id) !== String(id))
            saveTasks(user, filtered);
            renderTasks();
            return
        }
        if (e.target.classList.contains('edit')) {
            const t = tasks.find(x => String(x.id) === String(id))
            if (!t) return
            const newTitle = prompt('Edit task title', t.title)
            if (newTitle == null) return
            t.title = newTitle.trim() || t.title
            saveTasks(user, tasks);
            renderTasks();
            return
        }
    })

    tasksEl.addEventListener('change', (e) => {
        if (!e.target.classList.contains('chk')) return
        const id = e.target.getAttribute('data-id')
        const user = getCurrent()
        const tasks = loadTasks(user)
        const t = tasks.find(x => String(x.id) === String(id))
        if (!t) return
        t.completed = e.target.checked
        saveTasks(user, tasks);
        renderTasks()
    })

    addTaskBtn.addEventListener('click', () => {
        const title = taskInput.value.trim()
        if (!title) return alert('Enter a task')
        const user = getCurrent()
        const tasks = loadTasks(user)
        const task = { id: Date.now(), title, completed: false, created: Date.now() }
        tasks.unshift(task)
        saveTasks(user, tasks)
        taskInput.value = ''
        renderTasks()
    })

    function openAppFor(username) {
        authSection.classList.add('hidden')
        appSection.classList.remove('hidden')
        welcomeEl.textContent = `Hello, ${username}`
        renderTasks()
    }

    function escapeHtml(s) { return String(s).replace(/[&<>"']/g, function(c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": "&#39;" }[c] }) }

    // init
    const current = getCurrent()
    if (current) { openAppFor(current) }

})();