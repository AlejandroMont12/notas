function useNotes() {
  var CLAVE = 'sticky_notes_v1';

  var init = React.useState(function() {
    try {
      var raw = localStorage.getItem(CLAVE);
      if (!raw) return [];
      var datos = JSON.parse(raw);
      if (!Array.isArray(datos)) return [];
      return datos.filter(function(n) { return n && typeof n.desc === 'string'; });
    } catch(e) { return []; }
  });

  var notas    = init[0];
  var setNotas = init[1];

  React.useEffect(function() {
    try { localStorage.setItem(CLAVE, JSON.stringify(notas)); }
    catch(err) { console.error('Error Local Storage:', err); }
  }, [notas]);

  function agregarNota(titulo, desc, importante) {
    var nuevaNota = {
      id: Date.now().toString(),
      titulo: titulo.trim().slice(0, 80),
      desc:   desc.trim().slice(0, 500),
      importante: importante,
    };
    setNotas(function(prev) { return [nuevaNota].concat(prev); });
  }

  function eliminarNota(id) {
    setNotas(function(prev) { return prev.filter(function(n) { return n.id !== id; }); });
  }

  return { notas: notas, agregarNota: agregarNota, eliminarNota: eliminarNota };
}
