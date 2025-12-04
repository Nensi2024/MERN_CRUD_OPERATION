import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Update() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [age, setAge] = useState(0);
  const [error, setError] = useState();
  const navigate = useNavigate()
  const { id } = useParams();



  const getSingleUser = async () => {
    const response = await fetch(`http://localhost:5000/api/user/${id}`);
    const result = await response.json();

    if (!response.ok) {
      console.log(result.error);
      setError(result.error);
    }
    if (response.ok) {
      setError("");
      console.log("updated user", result);
      setname(result.name);
      setemail(result.email);
      setAge(result.age);
    }
  };
  useEffect(() => {
    getSingleUser();
  },[]);
   

  const handleUpdate = async(e) => {
     e.preventDefault();
    const UpdateUser = { name, email, age };
    const response = await fetch(`http://localhost:5000/api/user/${id}`, {
      method: "PATCH",
      body: JSON.stringify(UpdateUser),
      headers: {
        "Content-type": "application/json",
      },
    });
    const result = await response.json();
    if (!response.ok) {
      console.log(result.error);
      setError(result.error);
    }
    if (response.ok) {
      console.log(result);
      navigate("/all")
      setError("");
    }
  }



  return (
    <div className="container my-2">
      {error && <div className="alert alert-danger">{error}</div>}
      <h1 className="text-center">Update Data</h1>
      <form onSubmit={handleUpdate}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setname(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setemail(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Age</label>
          <input
            type="number"
            className="form-control"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Update;
