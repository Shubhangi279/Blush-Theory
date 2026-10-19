import axios from "axios";
import React, { useRef } from "react";

export default function Adduser() {
  let x1 = useRef(null);
  let x2 = useRef(null);
  let x3 = useRef(null);

  function myfunc(event) {
    event.preventDefault();

    let data = {
      name: x1.current.value,
      age: x2.current.value,
      place: x3.current.value,
    };

    console.log(data);

    axios.post("http://localhost:9900/api/users", data)
    .then(result=>{
        console.log(result);
    }).catch(err=>{
        console.log(err);
    });
  }

  return (
    <div className="min-h-screen bg-pink-50 p-10">
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-pink-700 text-center mb-6">
          Blush Theory
        </h1>

        <h2 className="text-xl font-semibold text-center mb-5">
          Add User
        </h2>

        <form onSubmit={myfunc} className="flex flex-col gap-4">
          <input
            ref={x1}
            type="text"
            placeholder="Enter Name"
            required
            className="border border-pink-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          <input
            ref={x2}
            type="number"
            placeholder="Enter Age"
            required
            className="border border-pink-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          <input
            ref={x3}
            type="text"
            placeholder="Enter Place"
            required
            className="border border-pink-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          <button
            type="submit"
            className="bg-pink-600 text-white p-3 rounded-lg font-semibold hover:bg-pink-700"
          >
            Add User
          </button>
        </form>

      </div>
    </div>
  );
}