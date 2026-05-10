import { useState } from 'react';

function ListTask({ tasks, onDelete }) {
  return (
    <ul>
      {tasks.length > 0 ? tasks.map(task => (
        <li key={task.id} className="task-item">
            <div>
                <span style={{ marginRight: '10px' }}>{task.title}</span>
                <span className={`badge ${task.status}`}>{task.status}</span>
            </div>
          <button onClick={() => onDelete(task.id)} className="btn-delete">Delete</button>
        </li>
      )) : <p>No tasks found!</p>}
    </ul>
  );
}
export default ListTask;