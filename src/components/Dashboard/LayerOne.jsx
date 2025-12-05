import React from "react";
import { Plus } from "lucide-react";

export default function LayerOne({ onAddClick }) {

  //testing
  console.log(onAddClick);

  //start
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-4xl font-bold text-gray-900">
          Employee Management
        </h1>
        <p className="text-gray-600 text-lg mt-2">
          Manage team members, roles, and performance tracking
        </p>
      </div>
      <button
        onClick={onAddClick}
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
      >
        <Plus size={20} />
        Add New Employee
      </button>
    </div>
  );
}
