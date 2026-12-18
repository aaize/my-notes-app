import { useState } from "react";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Add and Update
  const handleAddNote = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill in both fields");
      return;
    }

    if (editId !== null) {
      const updatedNotes = notes.map((note) =>
        note.id === editId
          ? { ...note, title, content }
          : note
      );

      setNotes(updatedNotes);
      setEditId(null);
    } else {
      const newNote = {
        id: Date.now(),
        title,
        content
      };

      setNotes([...notes, newNote]);
    }

    setTitle("");
    setContent("");
  };

  // Edit
  const handleEditNote = (index) => {
    const selectedNote = notes[index];

    setTitle(selectedNote.title);
    setContent(selectedNote.content);
    setEditId(selectedNote.id);
  };

  //Search
  const filteredNotes = notes.filter((note) => {
    return (
      note.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Delete
  const handleDeleteNote = (index) => {
    const filteredNotes = notes.filter(
      (_, i) => i !== index
    );

    setNotes(filteredNotes);
  };

  return (
    <div className="App">

      <h1>My Notes App</h1>
      <p>Create and manage your notes</p>

      <NoteForm
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        handleAddNote={handleAddNote}
        editId={editId}
      />

      <h2>My Previous Notes ({notes.length})</h2>
      <h3>Search your Notes</h3>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <NotesList
        notes={filteredNotes}
        handleEditNote={handleEditNote}
        handleDeleteNote={handleDeleteNote}
      />

    </div>
  );
}

export default App;