// import React from 'react';
// import StudentList from './StudentList';

// function App() {
//   const students = [
//   { id: 1, name: 'Alice', age: 21, marks: 85 },
//   { id: 2, name: 'Bob', age: 22, marks: 45 },
//   { id: 3, name: 'Charlie', age: 20, marks: 70 },
// ];


//   return (
//     <div>
//       <h1>Student Management System</h1>
//       <StudentList students={students} />
//     </div>
//   );
// }

// export default App;
import React, { useState } from 'react';
import StudentList from './StudentList';
import AddStudentForm from './AddStudentForm';


function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'chikni', age: 21  ,marks: 85 },
    { id: 2, name: 'chameli', age: 22 ,marks: 45 },
  ]);


  const addStudent = (newStudent) => {
    setStudents([...students, { ...newStudent, id: students.length + 1 }]);
  };


  return (
    <div>
      <h1>Student Management System</h1>
      <AddStudentForm onAddStudent={addStudent} />
      <StudentList students={students} />
    </div>
  );
}


export default App;
