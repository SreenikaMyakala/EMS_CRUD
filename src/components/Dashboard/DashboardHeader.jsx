import React from "react";
import LayerOne from "./LayerOne.jsx";
import LayerTwo from "./LayerTwo.jsx";

export default function DashboardHeader({ onAddClick }) {
  return (
    <div>
      <LayerOne onAddClick={onAddClick} />
      <LayerTwo />
    </div>
  );
}
