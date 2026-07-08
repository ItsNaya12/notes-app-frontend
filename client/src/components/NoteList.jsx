import React from "react";

const NoteList = ({ notes, onEdit, onDelete }) => {
  if (!notes.length) {
    return <p className="status">No notes found.</p>;
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <div key={note._id} className="note-card">
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <div className="note-actions">
            <button onClick={() => onEdit(note)}>Edit</button>
            <button onClick={() => onDelete(note._id)} className="danger">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NoteList;