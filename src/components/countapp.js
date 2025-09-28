import React, { useState } from 'react';

function TaskList() {
  // Initial tasks list
  const [tasks, setTasks] = useState(["Task 1", "Task 2"]);


  const addTask = () => {
    setTasks([...tasks, `Task ${tasks.length}`]); // Adding new task to array
  };


  const deleteTask = () => {
    if (tasks.length > 0) {
        setTasks(tasks.slice(1)); // Correct way to remove last task
    }
  };

  
  return (
    <>
      <ul>
        {tasks.map((value, index) => (
          <li key={index}>{value}</li>
        ))}
      </ul>
      <button onClick={addTask}>Add Task</button>
       <button onClick={deleteTask}>Delete</button>
    </>
  );
}

export default TaskList;

