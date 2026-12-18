function NoteForm({
    title,
    setTitle,
    content,
    setContent,
    handleAddNote,
    editId
}) {
    return (
        <form onSubmit={handleAddNote}>

            <input
                type="text"
                placeholder="Enter your title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Enter your notes"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <button type="submit">
                {editId !== null ? "Update Note" : "Add Note"}
            </button>

        </form>
    );
}

export default NoteForm;