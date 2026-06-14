import React, { useState } from "react";

export default function App() {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "John Doe",
      phone: "9876543210",
      category: "Friends",
    },
  ]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Friends");
  const [search, setSearch] = useState("");

  const addContact = () => {
    if (!name || !phone) return;

    setContacts([
      ...contacts,
      {
        id: Date.now(),
        name,
        phone,
        category,
      },
    ]);

    setName("");
    setPhone("");
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1>Contact Book</h1>

      <input
        style={styles.input}
        placeholder="Search Contact"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        <input
          style={styles.input}
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <select
          style={styles.input}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Friends</option>
          <option>Family</option>
          <option>Work</option>
        </select>

        <button style={styles.addBtn} onClick={addContact}>
          Add Contact
        </button>
      </div>

      {filteredContacts.map((contact) => (
        <div key={contact.id} style={styles.card}>
          <h3>{contact.name}</h3>
          <p>{contact.phone}</p>
          <p>{contact.category}</p>

          <button
            style={styles.deleteBtn}
            onClick={() => deleteContact(contact.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Arial",
  },

  input: {
    padding: "10px",
    margin: "5px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },

  addBtn: {
    padding: "10px 15px",
    background: "green",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  card: {
    background: "#f5f5f5",
    padding: "15px",
    marginTop: "10px",
    borderRadius: "8px",
  },

  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};