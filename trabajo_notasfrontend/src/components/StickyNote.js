function StickyNote(props) {
  var nota = props.nota;
  return (
    <div className={nota.importante ? 'nota importante' : 'nota'}>
      <button className="btn-eliminar" onClick={function() { props.onEliminar(nota.id); }}>X</button>
      {nota.titulo ? <h3 className="nota-titulo">{nota.titulo}</h3> : null}
      <p className="nota-desc">{nota.desc}</p>
    </div>
  );
}
