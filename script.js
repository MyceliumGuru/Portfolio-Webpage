const button = document.getElementById("projectBtn");
const projects = document.getElementById("projectList");

button.addEventListener("click", () => {

    projects.classList.toggle("hidden");

    if(projects.classList.contains("hidden")){
        button.textContent = "Show Future Projects";
    }
    else{
        button.textContent = "Hide Future Projects";
    }
});


let count = 0;

const counter = document.getElementById("counter");

const interval = setInterval(() => {

    count++;

    counter.textContent = count;

    if(count >= 42){
        clearInterval(interval);
    }

}, 50);
