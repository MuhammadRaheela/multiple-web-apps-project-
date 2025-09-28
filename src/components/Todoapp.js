import '../index.css'
import React, { useState } from 'react'

function Todoapp() {
  const [initial, setInitial] = useState("");  
  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);


  const getInput = (event) => {
    setInitial(event.target.value);
  };




  const getData = () => {
    if (!initial.trim()) {
      alert("Please enter a task!");
      return;
    }
    if (editIndex === null) {
      setData([initial, ...data]); 
    } else {
      const updatedData = data.map((task, index) =>
        index === editIndex ? initial : task
      );

      setData(updatedData);
      setEditIndex(null);
    }
    setInitial(""); 
  };

  

  const editTask = (index) => {
    setEditIndex(index); 
    setInitial(data[index]); 
  };


  const deleteTask = (index) => {
    const filteredData = data.filter((_, id) => id !== index);
    setData(filteredData);
  };
 


  return (
    <>

      <div className='container'>
        <div className='inputTask'>
          <input type='text' placeholder='Enter your Todo' value={initial} onChange={getInput}/>
          <button onClick={getData}>{editIndex !== null ? "Update" : "Add"}</button>
        </div>


        {data.map((task, index) => (
          <div className='taskData' key={index}>
            <h1>{task}</h1>
            <i id="editIcon" onClick={() => editTask(index)} className="fa-solid fa-pencil"></i>
            <i id="deleteIcon" onClick={() => deleteTask(index)} className="fa-solid fa-trash"></i>
          </div>
        ))}
      </div>


    </>
  );
}

export default Todoapp;








