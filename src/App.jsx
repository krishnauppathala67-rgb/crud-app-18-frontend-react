import { useEffect, useState } from "react";
import axios from "axios";
import { auth } from "./firebase";

import Register from "./components/Register";
import Login from "./components/Login";
import LogoutButton from "./components/LogoutButton";

function App() {
  const [page, setPage] = useState("register");

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  const API = import.meta.env.VITE_API_URL;
  console.log("API =", API);

  // ---------------- AUTH HEADERS ----------------
  const getAuthHeaders = async () => {
    const user = auth.currentUser;

    if (!user) {
      alert("Please login first");
      return null;
    }

    const token = await user.getIdToken();

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  // ---------------- HOME ----------------
  useEffect(() => {
    if (page === "crud") {
      axios
        .get(`${API}/`)
        .then((res) => setMessage(res.data.message))
        .catch((err) => console.log(err));
    }
  }, [API, page]);

  // ---------------- LOAD STUDENTS ----------------
  const loadStudents = async () => {
    try {
      const config = await getAuthHeaders();

      if (!config) return;

      const res = await axios.get(`${API}/read`, config);

      setStudents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (page === "crud") {
      loadStudents();
    }
  }, [page]);

  // ---------------- CREATE / UPDATE ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const config = await getAuthHeaders();

      if (!config) return;

      if (editId) {
        await axios.put(
          `${API}/update/${editId}`,
          {
            name,
            age: Number(age),
          },
          config
        );
      } else {
        await axios.post(
          `${API}/create`,
          {
            name,
            age: Number(age),
          },
          config
        );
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
      const config = await getAuthHeaders();

      if (!config) return;

      await axios.delete(`${API}/delete/${id}`, config);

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

  // ---------------- PAGE FLOW ----------------
  if (page === "register") {
    return <Register goToLogin={() => setPage("login")} />;
  }

  if (page === "login") {
    return <Login onLoginSuccess={() => setPage("crud")} />;
  }

  // ---------------- CRUD PAGE ----------------
  return (
    <div style={{ padding: "30px" }}>
      <h1>CRUD App (React + FastAPI + Firebase)</h1>

      <LogoutButton onLogout={() => setPage("login")} />

      <h3 style={{ color: "green" }}>Backend: {message}</h3>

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

      {open && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              width: "300px",
              margin: "100px auto",
            }}
          >
            <h2>{editId ? "Update Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
              <input
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <br />
              <br />

              <input
                placeholder="Enter age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />

              <br />
              <br />

              <button type="submit">{editId ? "Update" : "Create"}</button>
            </form>

            <br />

            <button onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}

      <hr />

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