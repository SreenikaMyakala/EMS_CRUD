import React from "react";
import { Mail, Phone, Pencil, Trash2 } from "lucide-react";

export default function Card({ employee, onEdit, onDelete }) {
  const getInitials = (firstName, lastName) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const getAvatarColor = (id) => {
    const colors = [
      "bg-indigo-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-orange-500",
      "bg-green-500",
      "bg-blue-500",
    ];
    // unique color per user 
    return colors[id % colors.length]; 
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <div
            className={`w-16 h-16 rounded-xl ${getAvatarColor(
              employee.id
            )} flex items-center justify-center text-white text-xl font-semibold`}
          >
            {getInitials(employee.firstName, employee.lastName)}
          </div>
          <div className="flex-1">
            <h5 className="text-lg font-semibold text-gray-900 mb-1">
              {employee.firstName} {employee.lastName}
            </h5>
            <p className="text-black-600 text-sm mb-1 font-semibold">
              ID: {employee.employeeId}
            </p>
            <p className="text-gray-400 text-xs uppercase">
              HYDERABAD
            </p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-gray-700">
            <Mail size={16} className="text-gray-500" />
            <span className="text-sm">{employee.email}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Phone size={16} className="text-gray-500" />
            <span className="text-sm">{employee.mobile}</span>
          </div>
        </div>

        <div className="mb-3">
          <p className="text-gray-600 text-sm mb-2">👤 Role</p>
          <span className="inline-block px-3 py-1.5 bg-purple-100 text-purple-800 rounded-lg text-xs font-medium">
            {employee.role
              ? employee.role.charAt(0).toUpperCase() + employee.role.slice(1)
              : "N/A"}
          </span>
        </div>

        <div className="mb-3">
          <p className="text-gray-600 text-sm mb-2">💼 Employment Type</p>
          <span className="inline-block px-3 py-1.5 bg-green-100 text-green-800 rounded-lg text-xs font-medium">
            {employee.employmentType
              ? employee.employmentType
                  .split("-")
                  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(" ")
              : "N/A"}
          </span>
        </div>

        <div className="mb-5">
          <p className="text-gray-600 text-sm mb-2">👥 Teams</p>
          <span className="inline-block px-3 py-1.5 bg-blue-100 text-blue-800 rounded-lg text-xs font-medium">
            No Team
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(employee)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-blue-500 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Pencil size={16} />
            Update
          </button>
          <button
            onClick={() => onDelete(employee.id)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-red-500 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
