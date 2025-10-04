import React from "react";
import "./MainDash.css";
import Cards from "../Cards/Cards";
import Table from "../Table/Table";

export default function MainDash() {
  return (
    <div>
      <div className="MainDash">
        <h1>Dashboard</h1>
        <Cards />

        <Table />
      </div>
    </div>
  );
}
