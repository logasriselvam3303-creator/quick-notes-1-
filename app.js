const textBox = document.getElementById("note-text");
const saveButton = document.getElementById("save");
const message = document.getElementById("message");
const list = document.getElementById("notes");
const empty = document.getElementById("empty");
const count = document.getElementById("count");

async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => null);
    return { ok: response.ok, data };
  } catch {
    return { ok: false, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? "error" : "success";
}

function renderNotes(notes) {
  list.replaceChildren();
  empty.hidden = notes.length > 0;
  count.textContent = `${notes.length} ${notes.length === 1 ? "note" : "notes"}`;
  for (const note of notes) {
    const item = document.createElement("li");
    item.className = "note card";
    const content = document.createElement("p");
    content.className = "note-text";
    content.textContent = note.text;
    const date = document.createElement("small");
    date.textContent = new Date(`${note.created_at.replace(" ", "T")}Z`).toLocaleString();
    item.append(content, date);
    list.append(item);
  }
}

async function loadNotes() {
  const result = await api("GET", "/notes");
  if (result.ok && Array.isArray(result.data)) renderNotes(result.data);
  else showMessage(result.data?.error || "Could not load notes.", true);
}

async function saveNote() {
  saveButton.disabled = true;
  showMessage("");
  const result = await api("POST", "/notes", { text: textBox.value });
  if (result.ok) {
    textBox.value = "";
    showMessage("Your note was saved.");
    await loadNotes();
    textBox.focus();
  } else {
    showMessage(result.data?.error || "Could not save your note.", true);
  }
  saveButton.disabled = false;
}

saveButton.addEventListener("click", saveNote);
textBox.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") saveNote();
});
loadNotes();
