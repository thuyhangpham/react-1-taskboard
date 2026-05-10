import { useState } from "react";

function Filter({ searchTerm, setSearchTerm, filterStatus, setFilterStatus }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <input
        placeholder="Search by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <select
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="all">All</option>
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  );
}

export default Filter;
