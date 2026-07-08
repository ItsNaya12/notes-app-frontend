import React, { useEffect, useMemo, useState } from "react";
import "react-confirm-alert/src/react-confirm-alert.css";
import { confirmAlert } from "react-confirm-alert";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";
import { createNote, deleteNote, getNotes, updateNote } from "../api/notesApi";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getNotes();
      setNotes(res.data);
    } catch (err) {
      setError("Failed to load notes");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async (noteData) => {
    try {
      setError("");
      if (editingNote) {
        await updateNote(editingNote._id, noteData);
        setEditingNote(null);
      } else {
        await createNote(noteData);
      }
      fetchNotes();
    } catch (err) {
      setError("Failed to save note");
      console.error(err);
    }
  };

  const confirmDelete = (id) => {
    confirmAlert({
      title: "Delete note?",
      message: "Are you sure you want to delete this note?",
      buttons: [
        {
          label: "Cancel",
        },
        {
          label: "Delete",
          onClick: () => handleDelete(id),
        },
      ],
    });
  };

  const handleDelete = async (id) => {
    try {
      setError("");
      await deleteNote(id);
      fetchNotes();
    } catch (err) {
      setError("Failed to delete note");
      console.error(err);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
  };

  const cancelEdit = () => {
    setEditingNote(null);
  };

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const title = note.title || "";
      const content = note.content || "";
      const q = search.toLowerCase();
      return title.toLowerCase().includes(q) || content.toLowerCase().includes(q);
    });
  }, [notes, search]);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="topbar">
        <h1>Notes App</h1>
        <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div className="controls">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <NoteForm
        onSubmit={handleSubmit}
        editingNote={editingNote}
        cancelEdit={cancelEdit}
      />

      {loading && <p className="status">Loading notes...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && (
        <NoteList
          notes={filteredNotes}
          onEdit={handleEdit}
          onDelete={confirmDelete}
        />
      )}
    </div>
  );
};

export default Home;