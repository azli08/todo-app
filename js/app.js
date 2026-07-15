const addBtn = document.getElementById("addBtn");
const input = document.getElementById("todo-input");
const categorySelect = document.getElementById("category");
const prioritySelect = document.getElementById("priority");
const list = document.getElementById("list");
const filterCategorySelect = document.getElementById("filter-category");
const filterPrioritySelect = document.getElementById("filter-priority");

const signupContainer = document.getElementById("signup-container");
const todoContainer = document.getElementById("todo-container");

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

const logoutBtn = document.getElementById("logoutBtn");

const finishSignup = document.getElementById("finishSignup");
const next1 = document.getElementById("next1");
const next2 = document.getElementById("next2");

const back2 = document.getElementById("back2");
const back3 = document.getElementById("back3");



let filterCategory = "all";
let filterPriority = "all";
let todos = [];

let currentStep = 1;
let userData = {
    username: "",
    email: "",
    password: ""
};

function showStep(step){
    step1.classList.add("hidden");
    step2.classList.add("hidden");
    step3.classList.add("hidden");

    document.getElementById(`step${step}`).classList.remove("hidden");


}



next1.addEventListener("click", () => {
    let username = document.getElementById("username").value.trim();

    if(username === ""){
        alert("Username required");
        return;
    }

    userData.username=username;

    currentStep=2;

    showStep(2);


});

next2.addEventListener("click", () => {
    let email = document.getElementById("email").value.trim();

    if(!email.includes("@")){
        alert("Invalid email");
        return;
    }

    userData.email=email;

    currentStep=3;

    showStep(3);
});

back2.addEventListener("click", () => {
    currentStep = 1;

    showStep(1);
});

back3.addEventListener("click", () => {

    currentStep = 2;
    showStep(2);
});



finishSignup.addEventListener("click", () => {
    let password = document.getElementById("password").value;

    if(password.length<8){
        alert("Min 8 chars");
        return;
    }

    userData.password = password;

    localStorage.setItem("currentUser", userData.username);

    // location.reload();


    signupContainer.classList.add("hidden");

    todoContainer.classList.remove("hidden");

    logoutBtn.classList.remove("hidden");


    
});



function initApp() {
    const currentUser = localStorage.getItem("currentUser");

    if(currentUser){
        signupContainer.classList.add("hidden");
        todoContainer.classList.remove("hidden");
        logoutBtn.classList.remove("hidden");


    }else{
        signupContainer.classList.remove("hidden");
        todoContainer.classList.add("hidden");
        logoutBtn.classList.add("hidden");

        showStep(1);

    }

    
}

initApp();

const currentUser = localStorage.getItem("currentUser");

const saved = localStorage.getItem(`todos_${currentUser}`);

if(saved){
    todos = JSON.parse(saved);
}

addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    const category= categorySelect.value;
    const priority = prioritySelect.value;


    const todo = {
        id: Date.now(),
        text: text,
        category: category,
        priority: priority,
        completed: false
    };

    todos.push(todo);

    localStorage.setItem(`todos_${currentUser}`, JSON.stringify(todos));

    input.value = "";

    if (!category || !priority) {
    alert("Please select category and priority.");
    return;
}

    render();
});


function render(){
    list.innerHTML = "";

    const filtered = todos.filter(todo => {
        return(
            (filterCategory === "all" || todo.category === filterCategory) && (filterPriority === "all"|| todo.priority === filterPriority)
        );
    });


    filtered.forEach((todo) => {
        const li = document.createElement("li");
        li.className = "task-card";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        const text = document.createElement("span");
        text.innerText =`${todo.text} - ${todo.category} - ${todo.priority}`;


        // const title = document.createElement("h3");
        // title.innerText = todo.text;

        // const category = document.createElement("p");
        // category.innerText = todo.category;

        // const priority = document.createElement("p");
        // priority.innerText = todo.priority;

        // li.appendChild(title);
        // li.appendChild(category);
        // li.appendChild(priority);




        checkbox.addEventListener("change", () => {
            todo.completed = checkbox.checked;

            localStorage.setItem(`todos_${currentUser}`, JSON.stringify(todos));

            render();
        });


        if(todo.completed){
            text.style.textDecoration = "line-through";
            text.style.opacity = ".55"
        }

        const deletebtn = document.createElement("button");
        deletebtn.innerText = "Delete";

        deletebtn.addEventListener("click", () => {
            todos = todos.filter(
                event => {
                    return event.id !== todo.id;
                });


                localStorage.setItem(`todos_${currentUser}`, JSON.stringify(todos));

                render();
            
        });

        li.appendChild(checkbox);
        li.appendChild(text);
        li.appendChild(deletebtn);
        list.appendChild(li);
    });
}

filterCategorySelect.addEventListener("change", (event) => {
    filterCategory = event.target.value;
    render();
});

filterPrioritySelect.addEventListener("change", (event) => {
    filterPriority = event.target.value;

    render();
});

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    location.reload();
});

render();


// i just wanna try something

