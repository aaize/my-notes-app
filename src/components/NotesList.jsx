import NoteCard from "./NoteCard";

function NotesList({ notes, handleEditNote, handleDeleteNote }) {
    return (
        <div className="notes-container">
            {notes.map((note, index) => (
                <NoteCard
                    key={note.id}
                    note={note}
                    index={index}
                    handleEditNote={handleEditNote}
                    handleDeleteNote={handleDeleteNote}
                />
            ))}
        </div>
    );
}

export default NotesList;