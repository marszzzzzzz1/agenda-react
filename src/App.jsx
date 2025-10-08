import { useState, useEffect } from "react";
import ContactList from "./components/ContactList";
import AddContact from "./components/AddContact";
import "./App.css";

const API_URL = "http://localhost:3000/api/contactos";

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchContacts = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      if (Array.isArray(data)) {
        setContacts(data);
      }
    } catch (error) {
      console.error("Error al obtener contactos:", error);
    } finally {
      setLoading(false);
    }
  };

  const addContact = async (newContact) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newContact),
      });
      if (response.ok) {
        alert("Contacto agregado exitosamente.");
        await fetchContacts();
      } else {
        alert("Error al agregar el contacto.");
      }
    } catch (error) {
      console.error("Error al agregar contacto:", error);
      alert("Error de red. No se pudo agregar el contacto.");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  if (loading) {
    return (
      <div className="loading-message">
        <p>Cargando contactos...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <h1>Agenda de Contactos</h1>
      <div className="flex-container">
        <AddContact onAddContact={addContact} />
        <ContactList contacts={contacts} />
      </div>
    </div>
  );
}
