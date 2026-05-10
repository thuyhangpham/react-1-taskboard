import { useState } from 'react';

function ListTask({ tasks, onDelete }) {
  return (
    <ul>
      {tasks.length > 0 ? tasks.map(task => (
        <li key={task.id} style={{ marginBottom: '10px' }}>
          <strong>{task.title}</strong> - <span>{task.status}</span>
          <button onClick={() => onDelete(task.id)} style={{ marginLeft: '10px' }}>Delete</button>
        </li>
      )) : <p>No tasks found!</p>}
    </ul>
  );
}
export default ListTask;