import React, { useState, useEffect } from "react";
import DashboardHeader from "./components/Dashboard/DashboardHeader.jsx";
import PopupForm from "./components/Popup/PopupForm.jsx";
import { Plus } from "lucide-react";
import Card from "./components/Cardlist/Card.jsx";
import LayerTwo from "./components/Dashboard/LayerTwo.jsx";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [displayedEmployees, setDisplayedEmployees] = useState([]);
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState(null);

  // localStorage
  useEffect(() => {
    const saved = localStorage.getItem("employees");
    if (saved) {
      const data = JSON.parse(saved); //parsing
      setEmployees(data);
      setDisplayedEmployees(data);
    }
  }, []);

  // Saving to localstorage
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // Search function
  const handleSearch = (searchText, role, employmentType) => {
    let result = employees;

    // Filter by search text
    if (searchText) {
      result = result.filter((emp) => {
        const fullName = emp.firstName + " " + emp.lastName;
        return (
          //converting name into lowercase => search 
          fullName.toLowerCase().includes(searchText.toLowerCase()) ||
          emp.employeeId.toLowerCase().includes(searchText.toLowerCase())
        );
      });
    }

    // Role filtering
    if (role !== "all") {
      result = result.filter((emp) => emp.role === role);
    }

    // Employment type filtering
    if (employmentType !== "all") {
      result = result.filter((emp) => emp.employmentType === employmentType);
    }

    setDisplayedEmployees(result);
  };

  const addEmployee = (employee) => {
    const newEmployee = { ...employee, id: Date.now() };
    const updated = [...employees, newEmployee];
    setEmployees(updated);
    setDisplayedEmployees(updated);
    setShowAddPopup(false);
  };

  const updateEmployee = (updatedEmployee) => {
    const updated = employees.map((emp) =>
      emp.id === updatedEmployee.id ? updatedEmployee : emp
    );
    setEmployees(updated);
    setDisplayedEmployees(updated);
    setShowEditPopup(false);
    setCurrentEmployee(null);
  };

  const deleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      const updated = employees.filter((emp) => emp.id !== id);
      setEmployees(updated);
      setDisplayedEmployees(updated);
    }
  };

  const handleEdit = (employee) => {
    setCurrentEmployee(employee);
    setShowEditPopup(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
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
            onClick={() => setShowAddPopup(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus size={20} />
            Add New Employee
          </button>
        </div>

        <LayerTwo onSearch={handleSearch} />

        {displayedEmployees.length === 0 ? (
          <div className="text-center mt-12">
            <p className="text-gray-500 text-lg">No employees found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {displayedEmployees.map((employee) => (
              <Card
                key={employee.id}
                employee={employee}
                onEdit={handleEdit}
                onDelete={deleteEmployee}
              />
            ))}
          </div>
        )}
      </div>

      {showAddPopup && (
        <PopupForm
          onClose={() => setShowAddPopup(false)}
          onSubmit={addEmployee}
        />
      )}

      {showEditPopup && currentEmployee && (
        <PopupForm
          onClose={() => {
            setShowEditPopup(false);
            //employee we are editing => null (reset)
            setCurrentEmployee(null);
          }}
          onSubmit={updateEmployee}
          employee={currentEmployee}
          isEdit={true}
        />
      )}
    </div>
  );
}
