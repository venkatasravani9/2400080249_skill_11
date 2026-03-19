import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>

      <Link to="/local">Local Users</Link> |{" "}
      <Link to="/users">Users API</Link> |{" "}
      <Link to="/posts">Fake API Posts</Link>
    </div>
  );
}

export default Dashboard;