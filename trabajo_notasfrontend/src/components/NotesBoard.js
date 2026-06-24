function NotesBoard(props) {
  if (props.notas.length === 0) {
    return (
      <div className="board">
        <p className="empty">Aún no hay notas. ¡Agrega una!</p>
      </div>
    );
  }
  return (
    <main className="board">
      <div className="grid">
        {props.notas.map(function(nota) {
          return <StickyNote key={nota.id} nota={nota} onEliminar={props.onEliminar} />;
        })}
      </div>
    </main>
  );
}
