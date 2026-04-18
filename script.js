let notes = JSON.parse(localStorage.getItem("notes")) || [];
let filterMode = "all";

/* SAVE */
function save() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

/* TOAST */
function showToast(msg) {
  let toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 2000);
}

/* ADD */
function addNote() {
  let title = document.getElementById("title").value.trim();
  let text = document.getElementById("text").value.trim();
  let category = document.getElementById("category").value;

  if (!title || !text) {
    showToast("❌ Please fill all fields");
    return;
  }

  notes.push({
    title,
    text,
    category,
    pinned: false,
    time: new Date().toLocaleString()
  });

  save();
  renderNotes();

  document.getElementById("title").value = "";
  document.getElementById("text").value = "";

  showToast("✅ Note Added");
}

/* DELETE */
function deleteNote(i) {
  notes.splice(i, 1);
  save();
  renderNotes();
  showToast("🗑️ Note Deleted");
}

/* EDIT */
function editNote(i) {
  let newText = prompt("Edit note:", notes[i].text);
  if (newText && newText.trim()) {
    notes[i].text = newText;
    save();
    renderNotes();
    showToast("✏️ Updated");
  }
}

/* PIN */
function togglePin(i) {
  notes[i].pinned = !notes[i].pinned;
  save();
  renderNotes();
}

/* FILTER */
function showAll(){ filterMode="all"; renderNotes(); }
function showPinned(){ filterMode="pinned"; renderNotes(); }
function showWork(){ filterMode="Work"; renderNotes(); }
function showPersonal(){ filterMode="Personal"; renderNotes(); }
function showStudy(){ filterMode="Study"; renderNotes(); }

/* RENDER */
function renderNotes() {
  let container = document.getElementById("notes");
  let search = document.getElementById("search").value.toLowerCase();

  container.innerHTML = "";

  let filtered = notes.filter(n => {
    let matchSearch =
      n.title.toLowerCase().includes(search) ||
      n.text.toLowerCase().includes(search);

    if (!matchSearch) return false;

    if (filterMode === "all") return true;
    if (filterMode === "pinned") return n.pinned;
    return n.category === filterMode;
  });

  filtered.sort((a,b) => b.pinned - a.pinned);

  filtered.forEach((n, i) => {
    container.innerHTML += `
      <div class="note">
        <div class="pin" onclick="togglePin(${i})">
          ${n.pinned ? "📌" : "📍"}
        </div>

        <h3>${n.title}</h3>
        <small>${n.category} • ${n.time}</small>
        <p>${n.text}</p>

        <button onclick="editNote(${i})">✏️</button>
        <button onclick="deleteNote(${i})">🗑️</button>
      </div>
    `;
  });
}

/* THEME */
function toggleTheme() {
  document.body.classList.toggle("dark");
}

renderNotes();