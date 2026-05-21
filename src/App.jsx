import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  const API = import.meta.env.VITE_API_URL;
  console.log("API =", API);

  // ---------------- HOME ----------------
  useEffect(() => {
    axios.get(`${API}/`)
      .then((res) => setMessage(res.data.message))
      .catch((err) => console.log(err));
  }, [API]);

  // ---------------- LOAD STUDENTS ----------------
  const loadStudents = async () => {
    try {
      const res = await axios.get(`${API}/read`);
      setStudents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // ---------------- CREATE / UPDATE ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API}/update/${editId}`, {
          name,
          age: Number(age),
        });
      } else {
        await axios.post(`${API}/create`, {
          name,
          age: Number(age),
        });
      }

      setName("");
      setAge("");
      setEditId(null);
      setOpen(false);
      loadStudents();
    } catch (err) {
      console.log(err);
    }
  };

  // ---------------- DELETE ----------------
  const deleteStudent = async (id) => {
    try {
      await axios.delete(`${API}/delete/${id}`);
      loadStudents();
    } catch (err) {
      console.log(err);
    }
  };

  // ---------------- EDIT ----------------
  const startEdit = (stu) => {
    setName(stu.name);
    setAge(stu.age);
    setEditId(stu.id);
    setOpen(true);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>CRUD App (React + FastAPI + Firebase)</h1>

      <h3 style={{ color: "green" }}>
        Backend: {message}
      </h3>

      {/* ADD BUTTON */}
      <button
        onClick={() => {
          setEditId(null);
          setName("");
          setAge("");
          setOpen(true);
        }}
      >
        + Add Student
      </button>

      {/* FORM POPUP */}
      {open && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)"
        }}>
          <div style={{
            background: "white",
            padding: "20px",
            width: "300px",
            margin: "100px auto"
          }}>
            <h2>{editId ? "Update Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
              <input
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <br /><br />

              <input
                placeholder="Enter age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
              <br /><br />

              <button type="submit">
                {editId ? "Update" : "Create"}
              </button>
            </form>

            <br />

            <button onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      <hr />

      {/* TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((stu) => (
            <tr key={stu.id}>
              <td>{stu.name}</td>
              <td>{stu.age}</td>
              <td>
                <button onClick={() => startEdit(stu)}>Edit</button>
                <button onClick={() => deleteStudent(stu.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;