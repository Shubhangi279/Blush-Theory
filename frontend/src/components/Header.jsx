import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-pink-100 p-5 flex justify-between items-center flex-wrap">
      <h1 className="text-3xl font-bold text-pink-700">
        Blush Theory
      </h1>

      <nav className="flex gap-5">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/adduser">Add User</Link>
        <Link to="/showuser">Show User</Link>
        <Link to="/rev1">Rev1</Link>
        <Link to="/pagenotfound">Pagenotfound</Link>
      </nav>
    </header>
  ) 
}