import axios from "axios";
import React, {useEffect, useState } from "react";

export default function Showuser() {
    const[record, setRecord] = useState([]);
    useEffect(()=>{
        console.log('effect hoko called');

        axios.get('http://localhost:9900/api/users')
        .then(res=>{
            console.log(res.data.dataset);
            // let xyz = 10000;
            setRecord(res.data.dataset)
        })
    }, []);


  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-3xl font-bold text-pink-700 mb-5">
        Show Users
      </h1>

      <table className="border-collapse border border-pink-300 w-full bg-white">
        <thead>
          <tr className="bg-pink-100">
            <th className="border p-3">Name</th>
            <th className="border p-3">Age</th>
            <th className="border p-3">Place</th>
          </tr>
        </thead>

        <tbody>
          {record.map((user) => (
            <tr key={user._id} className="text-center">
              <td className="border p-3">{user.name}</td>
              <td className="border p-3">{user.age}</td>
              <td className="border p-3">{user.place}</td>
            </tr>
          ))}

          {record.length === 0 && (
            <tr>
              <td colSpan="4" className="border p-4 text-gray-500">
                No users found.
              </td>
            </tr>
          )}
        </tbody> 
      </table>
    </div>
  );
}


