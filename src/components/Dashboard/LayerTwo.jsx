import React from "react";
import { Search } from "lucide-react";
import { useState } from "react";

export default function LayerTwo({ onSearch }) {
  const [searchText, setSearchText] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [employmentTypeFilter, setEmploymentTypeFilter] = useState("all");

  //event handling
  const handleSearchClick = () => {
    onSearch(searchText, roleFilter, employmentTypeFilter);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          type="text"
          placeholder="Search Employee Id/ Employee Name"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <select
        value={roleFilter}
        onChange={(e) => setRoleFilter(e.target.value)}
        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="all">All Roles</option>
        <option value="admin">Admin</option>
        <option value="executive">Executive</option>
        <option value="manager">Manager</option>
        <option value="developer">Developer</option>
      </select>

      <select
        value={employmentTypeFilter}
        onChange={(e) => setEmploymentTypeFilter(e.target.value)}
        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="all">All Employment Types</option>
        <option value="full-time">Full Time</option>
        <option value="part-time">Part Time</option>
        <option value="contract">Contract</option>
      </select>
       
       {/* Search event Fired  */}
      <button
        onClick={handleSearchClick}
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 flex items-center justify-center gap-2 transition-colors rounded-lg"
      >
        <Search size={20} />
        Search
      </button>
    </div>
  );
}
