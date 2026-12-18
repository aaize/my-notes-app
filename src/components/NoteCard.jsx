function NoteCard({ note, index, handleEditNote, handleDeleteNote }) {
    return (
        <div className="note-card" key={index}>
            <strong>{note.title}</strong>
            <div className="note-content">
                {note.content}
            </div>

            <br />
            <div className="note-card-footer">
                <button
                    className="edit-btn"
                    onClick={() => handleEditNote(index)}
                >
                    Edit
                </button>

                <button
                    className="delete-btn"
                    onClick={() => handleDeleteNote(index)}
                >
                    Delete
                </button>
            </div>

        </div>
    );
}

export default NoteCard;