let habits = JSON.parse(localStorage.getItem("habits")) || [];

const input = document.getElementById("habitInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("habitList");

function save() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

function display() {
    list.innerHTML = "";

    habits.forEach((habit, index) => {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = habit.text;

        if (habit.done) span.classList.add("done");

        span.onclick = () => toggleDone(index);

        let del = document.createElement("button");
        del.textContent = "X";
        del.classList.add("deleteBtn");

        del.onclick = () => deleteHabit(index);

        li.appendChild(span);
        li.appendChild(del);

        list.appendChild(li);
    });
}

function addHabit() {
    let text = input.value.trim();

    if (text === "") return alert("Please enter a habit!");

    habits.push({ text: text, done: false });
    save();
    display();
    input.value = "";
}

function toggleDone(i) {
    habits[i].done = !habits[i].done;
    save();
    display();
}

function deleteHabit(i) {
    habits.splice(i, 1);
    save();
    display();
}

addBtn.addEventListener("click", addHabit);

// Load habits on page load
display();