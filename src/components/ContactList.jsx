export default function ContactList({ contacts }) {
  return (
    <div className="card card-list">
      <div className="card-header-list">
        <h2>Lista de Contactos</h2>
      </div>
      <div className="card-content">
        {contacts.length === 0 ? (
          <p>No hay contactos aún.</p>
        ) : (
          <table className="contact-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Teléfono</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((c, index) => (
                <tr key={index}>
                  <td>{c.nombre}</td>
                  <td>{c.apellido}</td>
                  <td>{c.telefono}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
