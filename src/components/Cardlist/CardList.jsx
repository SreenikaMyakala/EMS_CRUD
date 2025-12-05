import React from "react";
import Card from "./Card.jsx";

function CardList({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="text-center mt-12">
        <p className="text-gray-500 text-lg">No employees found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {employees.map((employee) => (
        <Card
          key={employee.id}
          employee={employee}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default CardList;
