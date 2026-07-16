let input = document.querySelector("#input");
let btn = document.querySelector("#btn");
let ul = document.querySelector("#list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTask(task) {
    let li = document.createElement("li");
    let deletebtn = document.createElement("button");

    deletebtn.innerText = "Delete";
    deletebtn.classList.add("deletebtn");

    li.innerText = task;
    li.appendChild(deletebtn);
    ul.appendChild(li);
}

for (let item of tasks) {
    displayTask(item);
}

btn.addEventListener("click", function () {
    if (input.value.trim() === "") {
        return;
    }

    tasks.push(input.value);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTask(input.value);
    input.value = "";
});

ul.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("done");
    } else if (e.target.tagName === "BUTTON") {
        let li = e.target.parentElement;
        let text = li.firstChild.textContent;

        tasks = tasks.filter(function (item) {
            return item !== text;
        });

        localStorage.setItem("tasks", JSON.stringify(tasks));
        li.remove();
    }
});

input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        btn.click();
    }
});