import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [refresh, setRefresh] = useState(false);

  const handleNoteInput = (e) => {
    setNote(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:5000/api/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ note }),
    });
    setRefresh((prev) => !prev);
  };

  const handleDeleteNote = async (id) => {
    await fetch(`http://localhost:5000/api/notes/${id}`, {
      method: "DELETE",
    });
    setRefresh((prev) => !prev);
  };

  useEffect(() => {
    const fetchNotes = async () => {
      const response = await fetch(`http://localhost:5000/api/notes`);
      const data = await response.json();
      setNotes(data);
    };
    fetchNotes();
  }, [refresh]);

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          onChange={handleNoteInput}
          value={note}
          type="text"
          placeholder="Enter note..."
        />
        <input type="submit" value="Add" />
      </form>

      {notes.map((note) => {
        return (
          <li key={note.id}>
            {note.note}{" "}
            <button
              onClick={() => {
                handleDeleteNote(note.id);
              }}
            >
              Delete
            </button>
          </li>
        );
      })}
    </>
  );
}

export default App;
