function NoteForm(props) {
  var s1 = React.useState('');   var titulo     = s1[0]; var setTitulo     = s1[1];
  var s2 = React.useState('');   var desc       = s2[0]; var setDesc       = s2[1];
  var s3 = React.useState(false);var importante = s3[0]; var setImportante = s3[1];
  var s4 = React.useState('');   var error      = s4[0]; var setError      = s4[1];

  function handleAgregar() {
    if (!desc.trim()) { setError('La descripción es obligatoria.'); return; }
    setError('');
    props.onAgregar(titulo, desc, importante);
    setTitulo(''); setDesc(''); setImportante(false);
  }

  function handleKey(e) { if (e.key === 'Enter') handleAgregar(); }

  return (
    <div className="form">
      <input
        type="text" className="in-titulo" placeholder="Título"
        value={titulo} maxLength="80"
        onChange={function(e) { setTitulo(e.target.value); }}
        onKeyDown={handleKey}
      />
      <input
        type="text" className={error ? 'in-desc input-error' : 'in-desc'} placeholder="Descripción"
        value={desc} maxLength="500"
        onChange={function(e) { setDesc(e.target.value); if (error) setError(''); }}
        onKeyDown={handleKey}
      />
      <label className="check-label">
        <input type="checkbox" checked={importante} onChange={function(e) { setImportante(e.target.checked); }} />
        Importante!
      </label>
      <button className="btn-agregar" onClick={handleAgregar}>AGREGAR</button>
      {error ? <span className="error-msg">{error}</span> : null}
    </div>
  );
}
