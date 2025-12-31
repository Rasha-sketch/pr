import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import '../styles/Style.css';

const Students = () => {
  const [students, setStudents] = useState([]);
 
  useEffect(() => {
    const fetchAllStudents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/students");
        setStudents(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchAllStudents();
  }, []);

  //console.log(students);
  return (
    <div>
 <h1 align = 'center'> Students </h1>     
<div className="app" >   
      <div className="students">
        <table border= '2' width = '80%'>
          <thead> 
          <tr>
            <th>First name </th>
            <th>Last name </th>
            <th>Email  </th>
            <th>Major  </th>
            <th>Address  </th>
            <th>Image  </th>
            <th>Action  </th>
          </tr></thead>
          <tbody>
            {
              students.map((student) => (
                            <tr key={student.StdID} > 
                                <td>{student.Fname}</td>
                                <td>{student.Lname}</td>
                                <td>{student.Email}</td>
                                <td>{student.Description}</td>
                                <td>{student.Address}</td>
                                <td><img src={`data:image/png;base64,${student.Profile}`} alt="" /></td>
                                <td><button > Delete</button>
                                <button >Update </button></td>
                            </tr>
                      ))}            
          </tbody>
        </table>      
      </div></div>
      <button className="addHome">
        <Link to="/add" style={{ color: "inherit", textDecoration: "none" }}>
          Add new Student
        </Link>
      </button>
    </div>
    
  );
};

export default Students;
