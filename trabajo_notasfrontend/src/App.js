function App() {
  var hook = useNotes();
  return (
    <div>
      <header className="header">
        <span className="app-title">Post It Simulator!</span>
        <NoteForm onAgregar={hook.agregarNota} />
      </header>
      <NotesBoard notas={hook.notas} onEliminar={hook.eliminarNota} />
    </div>
  );
}
