import React from "react";
import logo from "../imgs/logo.png";
import "./sidebar.css";
import { SidebarData1 } from "./Data/Data";
import { UilSignOutAlt } from "@iconscout/react-unicons";
import { useState } from "react";

export default function Sidebar1() {
  return (
    <div className="Sidebar">
      {/* logo */}
      <div className="logo">
        <img src={logo} alt="" />
        <span>
          Sh<span>o</span>ps
        </span>
      </div>
      {/* menu */}
      <div className="menu">
        {SidebarData1.map((item, index) => {
          const [selected, setSelected] = useState(0);
          return (
            <div
              className={selected === index ? "menuItem active" : "menuItem"}
              key={index}
              onClick={() => setSelected(index)}
            >
              <item.icon />
              <span>{item.heading}</span>
            </div>
          );
        })}
        <div className="menuItem">
          <UilSignOutAlt />
        </div>
      </div>
    </div>
  );
}
