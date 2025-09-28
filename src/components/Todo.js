import React, { useState } from "react";
import { MdDelete,MdModeEditOutline } from "react-icons/md";
import { ToastContainer, toast ,Bounce,Zoom} from 'react-toastify';


function Todo() {
  let [stdname, setStdname] = useState("");
  let [course, setCourse] = useState("");
  let [student, setStudent] = useState([]);
  let [status, setStatus] = useState(false)
  let [index, setIndex] = useState()


  const deleteStd = (index) => {
    console.log(index)
    student.splice(index,1)
    console.log(student);
    setStudent([...student])
  }



  const editStd = (index) =>{
     setStdname(student[index].student_name)
     setCourse(student[index].course)
     setStatus(true)
     setIndex(index)
  }


  const UpdateStd = ()=>{
   student[index].student_name=stdname
   student[index].course=course
   setStudent([...student])
   setStatus(false)
   setCourse("")
   setStdname("");
}


  const submitForm = () => {
   if(stdname===""){

      toast.error('Enter Student name', {
         position: "top-right",
         autoClose: 5000,
         hideProgressBar: false,
         closeOnClick: false,
         pauseOnHover: true,
         draggable: true,
         progress: undefined,
         theme: "light",
         transition: Zoom
         });
   }else if(course===""){

         toast.error('Enter Student course', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Zoom
            });
      
   }else{
      toast.success('🦄 successfully done', {
         position: "top-right",
         autoClose: 5000,
         hideProgressBar: false,
         closeOnClick: false,
         pauseOnHover: true,
         draggable: true,
         progress: undefined,
         theme: "light",
         transition: Zoom
         });
      var data = {
         student_name: stdname,
         course: course,
       };
       setStudent([data, ...student]);
       setStdname("");
       setCourse("");
     };
    
   
   }
    




  

  return (
    <>    
    <ToastContainer/>
        <input type="text"placeholder="Enter Student Name"value={stdname} onChange={(e) => setStdname(e.target.value)}/>
        <input type="text"placeholder="Enter Student Course"value={course} onChange={(e) => setCourse(e.target.value)}/>

       { status ?
        <button onClick={() => UpdateStd()}>Update student</button>
      :
        <button onClick={() => submitForm()}>Add student</button>
      }

      <h1>STUDENT DATA</h1>

      {student.length > 0 ? (
        student.map((v, i) => {
          return (
            <div
              key={i}
              style={{
                width: "400px",
                height: "200px",
                backgroundColor: "pink",
                margin: "20px",
                border: "2px solid black",
                borderRadius: "10px",
              }}
            >
              <h1>{v.student_name}</h1>
              <h1>{v.course}</h1>
              <MdDelete  size={30} onClick={()=>deleteStd(i)}/>
            <MdModeEditOutline onClick={()=>editStd(i)} size={30}/>
            </div>
          );
        })
      ) : (
        <b>No student</b>
      )}
    </>
  );
}

export default Todo;
