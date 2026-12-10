import "./App.css";
import { useState, useEffect, SubmitEvent, ChangeEvent } from "react";
import Register from "./Register";
import Login from "./Login";
import type { Screen } from "./types";

type Note = {
  id: number;
  note: string;
  user_id: number;
};

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [refresh, setRefresh] = useState(false);
  const [screen, setScreen] = useState<Screen>(
    localStorage.getItem("token") ? "notes" : "login",
  );

  const handleNoteInput = (e: ChangeEvent<HTMLInputElement>) => {
    setNote(e.target.value);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const response = await fetch(`http://localhost:5000/api/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ note }),
    });
    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("token");
      setScreen("login");
      setNotes([]);
      return;
    }
    if (response.ok) {
      setRefresh((prev) => !prev);
    }
  };

  const handleDeleteNote = async (id: number) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`http://localhost:5000/api/notes/${id}`, {
      method: "DELETE",
      headers: {
        authorization: `Bearer ${token}`,
      },
    });
    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("token");
      setScreen("login");
      setNotes([]);
      return;
    }
    if (response.ok) {
      setRefresh((prev) => !prev);
    }
  };

  useEffect(() => {
    if (screen === "notes") {
      const token = localStorage.getItem("token");
      const fetchNotes = async () => {
        const response = await fetch(`http://localhost:5000/api/notes`, {
          headers: {
            authorization: `Bearer ${token}`,
          },
        });
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          setScreen("login");
          setNotes([]);
          return;
        }
        if (response.ok) {
          const data: Note[] = await response.json();
          setNotes(data);
        }
      };
      fetchNotes();
    }
  }, [refresh, screen]);

  const handleScreen = (e: Screen) => {
    setScreen(e);
  };

  return (
    <>
      {screen === "login" && <Login handleScreen={handleScreen} />}
      {screen === "register" && <Register handleScreen={handleScreen} />}
      {screen === "notes" && (
        <>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              setNote("");
              setNotes([]);
              setScreen("login");
            }}
          >
            Logout
          </button>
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
      )}
    </>
  );
}

export default App;
