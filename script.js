const countEl = document.getElementById("count");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const resetBtn = document.getElementById("resetBtn");

const noteForm = document.getElementById("noteForm");
const noteInput = document.getElementById("noteInput");
const noteList = document.getElementById("noteList");

let count = Number(localStorage.getItem("starter_count") || 0);
let notes = JSON.parse(localStorage.getItem("starter_notes") || "[]");

function renderCount() {
  countEl.textContent = String(count);
  localStorage.setItem("starter_count", String(count));
}

function renderNotes() {
  noteList.innerHTML = "";
  notes.forEach((note, index) => {
    const li = document.createElement("li");
    li.className = "note-item";

    const text = document.createElement("span");
    text.textContent = note;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "note-delete";
    delBtn.textContent = "Remove";
    delBtn.addEventListener("click", () => {
      notes.splice(index, 1);
      saveAndRenderNotes();
    });

    li.append(text, delBtn);
    noteList.appendChild(li);
  });
}

function saveAndRenderNotes() {
  localStorage.setItem("starter_notes", JSON.stringify(notes));
  renderNotes();
}

incrementBtn.addEventListener("click", () => {
  count += 1;
  renderCount();
});

decrementBtn.addEventListener("click", () => {
  count -= 1;
  renderCount();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  renderCount();
});

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = noteInput.value.trim();
  if (!value) return;
  notes.unshift(value);
  noteInput.value = "";
  saveAndRenderNotes();
});

renderCount();
renderNotes();