import React, { useState, useEffect } from "react";
import { useDoctors } from "../../Data/DoctorData";
import DoctorCard from "./DoctorCard";


export default function Doctors() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const { data, isLoading, error, isFetching } = useDoctors({
    search,
    department,
    page,
    pageSize,
  });
  console.log(data)

  // Handle doctor data
  const doctors = data || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / pageSize);

  // Dynamically generate department options from fetched doctors
  const [departments, setDepartments] = useState([]);
  useEffect(() => {
    if (doctors.length > 0) {
      const unique = [...new Set(doctors.map((doc) => doc.department))];
      setDepartments(unique);
    }
  }, [doctors]);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
        ডাক্তারদের তালিকা | Doctor Directory
      </h2>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1); // reset page when search changes
          }}
          placeholder="Search by name (EN/BN)"
          className="border border-gray-300 rounded px-3 py-2 flex-1"
        />
        <select
          value={department}
          onChange={(e) => {
            setDepartment(e.target.value);
            setPage(1); // reset page when filter changes
          }}
          className="border border-gray-300 rounded px-3 py-2"
        >
          <option value="">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Loading / Error */}
      {isLoading && <p>Loading doctors...</p>}
      {error && <p>Error fetching doctors</p>}

      {/* Doctor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex gap-2 justify-center mt-6">
          <button
            disabled={page <= 1}
            onClick={() => setPage((prev) => prev - 1)}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-4 py-2">
            {page} / {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {isFetching && <p className="mt-2 text-center">Updating data...</p>}
    </div>
  );
}
