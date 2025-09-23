import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Book from "../components/Book";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const Diary = () => {
  const { token } = useAuth();
  const [entries, setEntries] = useState([]);
  const [selectedEntryId, setSelectedEntryId] = useState("");
  const [flipToLast, setFlipToLast] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);

  const fetchEntries = async () => {
    try {
      const res = await axios.get("http://localhost:8080/journal", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const sorted = res.data.sort((a, b) => new Date(b.date) - new Date(a.date));
      setEntries(sorted);
      if (sorted.length) {
        setSelectedEntryId(sorted[0].id);
      }
    } catch (error) {
      console.error("Error fetching entries:", error);
    }
  };

  const fetchEntryById = async (id) => {
    try {
      const response = await axios.get(`http://localhost:8080/journal/id/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSelectedEntry(response.data);
    } catch (error) {
      console.error("Error fetching entry:", error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchEntries();
    }
  }, [token]);

  useEffect(() => {
    if (selectedEntryId) {
      fetchEntryById(selectedEntryId);
    }
  }, [selectedEntryId]);

  const handleSelect = (id) => {
    setSelectedEntryId(id);
  };

  // const handleAddNew = async () => {
  //   const today = new Date().toISOString().split("T")[0];
  //   const exists = entries.some((e) => e.date.startsWith(today));
  //   if (!exists) {
  //     const res = await axios.post(
  //       "http://localhost:8080/journal",
  //       { title: "", content: "" },
  //       { headers: { Authorization: `Bearer ${token}` } }
  //     );
  //     const newEntry = res.data;
  //     setEntries((prev) => [newEntry, ...prev]);
  //     setSelectedEntryId(newEntry.id);
  //     setFlipToLast(true);
  //     setTimeout(() => setFlipToLast(false), 500);
  //   }
  // };

  const handleSave = async (id, title, content, date) => {
    try {
      const response = await axios.put(
        `http://localhost:8080/journal/id/${id}`,
        { title, content, date },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const updated = response.data;
      setEntries((prev) => prev.map((e) => (e.id === id ? updated : e)));
      setSelectedEntry(updated);
      setFlipToLast(true);
      setTimeout(() => setFlipToLast(false), 500);
    } catch (error) {
      console.error("Error saving entry:", error);
    }
  };

const handleAddNew = async () => {
  try {
    // Save the currently selected entry before adding a new one
    if (selectedEntry) {
      await handleSave(
        selectedEntry.id,
        selectedEntry.title,
        selectedEntry.content,
        selectedEntry.date
      );
    }

    // Now create a new entry
    const today = new Date().toISOString().split("T")[0];
    const res = await axios.post(
      "http://localhost:8080/journal",
      { title: "", content: "" },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const newEntry = res.data;
    setEntries((prev) => [newEntry, ...prev]);
    setSelectedEntryId(newEntry.id);
    setSelectedEntry(newEntry);
    setFlipToLast(true);

    setTimeout(() => setFlipToLast(false), 500);
  } catch (error) {
    console.error("Error adding new entry:", error);
  }
};


//   const handleSave = async (id, title, content, date) => {
//   try {
//     const response = await axios.put(
//       `http://localhost:8080/journal/id/${id}`,
//       { title, content, date },
//       { headers: { Authorization: `Bearer ${token}` } }
//     );
//     const updated = response.data;
//     setEntries((prev) => prev.map((e) => (e.id === id ? updated : e)));
//     setSelectedEntry(updated);
//     setFlipToLast(true);
//     setTimeout(() => {
//       setFlipToLast(false);
//       setSelectedEntry({
//         id: '', 
//         title: '',
//         content: '',
//         date: new Date().toISOString().split("T")[0],
//       });
//     }, 1000);
//   } catch (error) {
//     console.error("Error saving entry:", error);
//   }
// };

  // const handleDelete = async (id) => {
  //   try {
  //     await axios.delete(`http://localhost:8080/journal/id/${id}`, {
  //       headers: { Authorization: `Bearer ${token}` },
  //     });
  //     const filtered = entries.filter((e) => e.id !== id);
  //     setEntries(filtered);
  //     if (selectedEntryId === id) {
  //       setSelectedEntryId(filtered.length ? filtered[0].id : "");
  //     }
  //   } catch (error) {
  //     console.error("Error deleting entry:", error);
  //   }
  // };

const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:8080/journal/id/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    console.log("Deleted Entry ID:",id);
    console.log("Current Entries:",entries);
    // Get fresh entries after delete
    const updatedEntries = entries.filter((entry) => entry.id !== id);
    setEntries(updatedEntries);

    // Clear selection if the deleted one was selected
    if (selectedEntryId === id) {
      if (updatedEntries.length > 0) {
        setSelectedEntryId(updatedEntries[0].id);
        setSelectedEntry(updatedEntries[0]);
      } else {
        setSelectedEntryId("");
        setSelectedEntry(null);
      }
    }
  } catch (error) {
    console.error("Error deleting entry:", error);
  }
};

  return (
    <>
      <Header />
      <div className="app-wrapper">
        <Sidebar
          entries={entries}
          selectedEntryId={selectedEntryId}
          onSelect={handleSelect}
          onAddNew={handleAddNew}
          onDelete={handleDelete}
        />
        <Book
          entry={selectedEntry}
          onSave={handleSave}
          flipToLast={flipToLast}
        />
      </div>
    </>
  );
};

export default Diary;
