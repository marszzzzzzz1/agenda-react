import { useState } from "react";

export default function AddContact({ onAddContact }) {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre.trim() || !formData.apellido.trim() || !formData.telefono.trim()) {
      alert("Por favor, complete todos los campos.");
      return;
    }
    onAddContact(formData);
    setFormData({ nombre: "", apellido: "", telefono: "" });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="card card-add">
      <div className="card-header-add">
        <h2>Agregar Nuevo Contacto</h2>
      </div>
      <div className="card-content">
        <form onSubmit={handleSubmit} className="form-space">
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="apellido"
            placeholder="Apellido"
            value={formData.apellido}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="telefono"
            placeholder="Teléfono"
            value={formData.telefono}
            onChange={handleChange}
            required
          />
          <button type="submit">Agregar Contacto</button>
        </form>
      </div>
    </div>
  );
}
