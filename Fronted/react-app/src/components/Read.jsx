import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Read() {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  const getData = async () => {
    const response = await fetch("http://localhost:5000/api/user");
    const result = await response.json();

    if (!response.ok) {
      console.log(result.error);
      setError(result.error);
    }
    if (response.ok) {
      setData(result);
    }
  };

 const handleDelete = async(id) =>{
  const response =  await fetch(`http://localhost:5000/api/user/${id}`,{
    method:"DELETE"
  })
  const result =  await response.json();
  if(!response.ok){
    console.log(result.error);
    setError(result.error);
  }
  if(response.ok){
    setError('delete Successfully');
    
  }
  setTimeout(() => {
    setError()
    getData();
  },2000);

 }


  useEffect(() => {
    getData();
  }, []);
  console.log(data);

  return (
    <div className="container my-2">
      {error && (
        <div className="alert alert-danger" >
          {error}
        </div>
      )}
      <h2 className="text-center">All Data</h2>
      <div className="row">
        {data?.map((ele) => (
          <div key={ele._id} className="col-3">
            <div className="card">
              <div className="card-body mb-2">
                <h5 className="card-title">{ele.name}</h5>
                <p className="card-subtitle mb-2 text-muted">{ele.email}</p>
                <h6 className="card-subtitle mb-2 text-muted">{ele.age}</h6>
                <Link to={`/${ele._id}`} className="card-link">
                  Edit
                </Link>
                <Link  className="card-link" onClick={()=>handleDelete(ele._id)}>
                  Delete
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Read;
