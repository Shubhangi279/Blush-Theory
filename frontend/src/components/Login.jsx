import React, { useState } from "react";

export default function Login() {

    let[counter, setCounter] = useState(1000);
    let count = 20;
    function myfunc(){
        count = 90;
        console.log(typeof setCounter);
        setCounter(counter + 1)
    }   
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-pink-700 mb-5">
        Login
      </h1>

      <form className="flex flex-col gap-4 max-w-sm">
        <input
          type="email"
          placeholder="Enter Email"
          className="border p-2 rounded"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-pink-600 text-white p-2 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}

