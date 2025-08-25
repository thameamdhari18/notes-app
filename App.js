import React, { useState, useRef } from "react";

// Higher-Order Component for logging
function withLogger(WrappedComponent) {
  return function EnhancedComponent(props) {
    const [logs, setLogs] = useState([]);

    const logAction = (message) => {
      const time = new Date().toLocaleTimeString();
      setLogs((prev) => [`[${time}] ${message}`, ...prev]);
      console.log(`[LOG]: ${message}`);
    };

    return (
      <div style={styles.wrapper}>
        <WrappedComponent {...props} logAction={logAction} />
        <div style={styles.logContainer}>
          <h3>Activity Log</h3>
          <ul style={styles.logList}>
            {logs.map((log, idx) => (
              <li key={idx} style={styles.logItem}>{log}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  };
}

function NotesApp({ logAction }) {
  const [notes, setNotes] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const noteInputRef = useRef();

  const handleAddNote = () => {
    const newNote = noteInputRef.current.value.trim();
    if (!newNote) return;

    if (editIndex !== null) {
      const updatedNotes = [...notes];
      const oldNote = updatedNotes[editIndex];
      updatedNotes[editIndex] = newNote;
      setNotes(updatedNotes);
      logAction(`Note Edited: "${oldNote}" → "${newNote}"`);
    } else {
      setNotes([...notes, newNote]);
      logAction(`Note Added: "${newNote}"`);
    }

    noteInputRef.current.value = "";
    noteInputRef.current.focus();
    setEditIndex(null);
  };

  const handleEditNote = (index) => {
    noteInputRef.current.value = notes[index];
    setEditIndex(index);
  };

  const handleDeleteNote = (index) => {
    const deletedNote = notes[index];
    setNotes(notes.filter((_, i) => i !== index));
    logAction(`Note Deleted: "${deletedNote}"`);
  };

  return (
    <div style={styles.appContainer}>
      <h2 style={{ textAlign: "center" }}>📝 Smart Note Taking App</h2>
      <div style={styles.inputGroup}>
        <input
          type="text"
          ref={noteInputRef}
          placeholder="Enter note..."
          style={styles.input}
        />
        <button onClick={handleAddNote} style={styles.addButton}>
          {editIndex !== null ? "Update Note" : "Add Note"}
        </button>
      </div>

      <ul style={styles.notesList}>
        {notes.map((note, idx) => (
          <li
            key={idx}
            style={{
              ...styles.noteItem,
              ...(editIndex === idx ? styles.editingNote : {}),
            }}
          >
            {note}
            <div>
              <button
                onClick={() => handleEditNote(idx)}
                style={{ ...styles.actionButton, background: "#28a745" }}
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => handleDeleteNote(idx)}
                style={{ ...styles.actionButton, background: "#dc3545" }}
              >
                🗑️ Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ✅ Inline styles object
const styles = {
  wrapper: {
    maxWidth: "600px",
    margin: "40px auto",
    fontFamily: "Segoe UI, sans-serif",
  },
  appContainer: {
    padding: "20px",
    background: "#f8f9fa",
    borderRadius: "12px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  },
  inputGroup: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "8px 12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
  addButton: {
    background: "#007bff",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  notesList: {
    marginTop: "20px",
    listStyle: "none",
    padding: 0,
  },
  noteItem: {
    background: "white",
    padding: "10px 14px",
    borderRadius: "8px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #ddd",
  },
  editingNote: {
    border: "2px solid #007bff",
    background: "#eaf3ff",
  },
  actionButton: {
    marginLeft: "6px",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
  },
  logContainer: {
    marginTop: "25px",
    background: "#fff3cd",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ffeeba",
  },
  logList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    maxHeight: "120px",
    overflowY: "auto",
  },
  logItem: {
    fontSize: "14px",
    marginBottom: "4px",
  },
};

export default withLogger(NotesApp);
