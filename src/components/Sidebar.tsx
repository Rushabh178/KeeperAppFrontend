import { useState } from "react";
import "./Sidebar.css";
import closeIcon from "../assets/icons/sidebar_close_icon.svg";
import openIcon from "../assets/icons/sidebar_icon.svg";
import searchIcon from "../assets/icons/search_icon.svg";
import { IoTrashBin } from "react-icons/io5";

export default function Sidebar({
  entries,
  selectedEntryId,
  onSelect,
  onAddNew,
  onDelete
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSelectEntry = (id) => {
    onSelect(id);
  };

  

  const groupByDate = (entries) => {
    const groups = { Today: [], Yesterday: [], "Last 7 Days": [], Older: [] };
    const now = new Date();
    const today = now.toDateString();
    const yesterday = new Date(now.getTime() - 86400000).toDateString();

    entries.forEach((entry) => {
      const entryDate = new Date(entry.date).toDateString();
      if (entryDate === today) groups.Today.push(entry);
      else if (entryDate === yesterday) groups.Yesterday.push(entry);
      else if (entry.date > new Date(now.getTime() - 7 * 86400000)) groups["Last 7 Days"].push(entry);
      else groups.Older.push(entry);
    });

    return groups;
  };

  const filteredEntries = entries.filter((entry) =>
    entry.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedEntries = groupByDate(filteredEntries);

  return (
    <>
      <button
        aria-label={isOpen ? "Close Sidebar" : "Open Sidebar"}
        className={`sidebar-toggle-btn ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <img src={isOpen ? closeIcon : openIcon} alt="Toggle sidebar" />
      </button>

      <aside className={`sidebar-panel ${isOpen ? "open" : ""}`} aria-hidden={!isOpen}>
        <div className="sidebar-top">
          <div className="search-input-wrapper">
            <img src={searchIcon} alt="Search" className="search-icon" />
            <input
              type="text"
              placeholder="Search Entries"
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="sidebar-content">
          {Object.entries(groupedEntries).map(([groupName, entries]) =>
            entries.length > 0 ? (
              <div key={groupName} className="memory-group">
                <h3 className="group-heading">{groupName}</h3>
                <ul className="sidebar-list">
                  {entries.map((entry) => (
                    <li
                      key={entry.id}
                      className={`memory-item ${selectedEntryId === entry.id ? 'active' : ''}`}
                      onClick={() => handleSelectEntry(entry.id)}
                    >
                      <span className="memory-title">{entry.title || "Untitled"}</span>
                      <span
                        className="delete-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(entry.id);
                        }}
                      >
                        <IoTrashBin />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null
          )}
        </div>

        <div className="new-entry-button">
          <button onClick={onAddNew} className="add-entry-btn">
            + New Entry
          </button>
        </div>
      </aside>
    </>
  );
}
