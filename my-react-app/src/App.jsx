import './App.css';

function App() {

const students = [
{ id: 1, name: "Rahul", age: 18, course: "BCA" },
{ id: 2, name: "Aman", age: 20, course: "BTech" },
{ id: 3, name: "Priya", age: 19, course: "BCA" },
{ id: 4, name: "Rohit", age: 21, course: "MCA" }
];

return ( <div> <h1>Student Details</h1>

  {students.map((student) => (
    <div key={student.id}>
      <h3>{student.name}</h3>
      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>
      <hr />
    </div>
  ))}

</div>

);
}

export default App;
