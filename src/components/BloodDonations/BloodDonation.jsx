import React, { useState } from "react";

const initialDonors = [
  {
    id: 1,
    name: "Rahim Uddin",
    bloodGroup: "A+",
    contact: "017XXXXXXXX",
    lastDonation: "2024-04-10",
    location: "Dhaka",
  },
  {
    id: 2,
    name: "Fatema Begum",
    bloodGroup: "B-",
    contact: "018XXXXXXXX",
    lastDonation: "2023-12-15",
    location: "Chittagong",
  },
  {
    id: 3,
    name: "Jamal Hossain",
    bloodGroup: "O+",
    contact: "019XXXXXXXX",
    lastDonation: "2024-01-20",
    location: "Dhaka",
  },
  {
    id: 4,
    name: "Salma Khatun",
    bloodGroup: "AB-",
    contact: "016XXXXXXXX",
    lastDonation: "2023-11-05",
    location: "Sylhet",
  },
  {
    id: 5,
    name: "Hasan Ali",
    bloodGroup: "A-",
    contact: "015XXXXXXXX",
    lastDonation: "2024-02-18",
    location: "Khulna",
  },
  {
    id: 6,
    name: "Nusrat Jahan",
    bloodGroup: "O-",
    contact: "013XXXXXXXX",
    lastDonation: "2024-03-10",
    location: "Rajshahi",
  },
  {
    id: 7,
    name: "Sakib Ahmed",
    bloodGroup: "B+",
    contact: "014XXXXXXXX",
    lastDonation: "2023-09-30",
    location: "Dhaka",
  },
  {
    id: 8,
    name: "Mina Akter",
    bloodGroup: "AB+",
    contact: "017XXXXXXXX",
    lastDonation: "2024-05-01",
    location: "Chittagong",
  },
  {
    id: 9,
    name: "Kamal Hossain",
    bloodGroup: "A+",
    contact: "018XXXXXXXX",
    lastDonation: "2023-10-20",
    location: "Sylhet",
  },
  {
    id: 10,
    name: "Tania Rahman",
    bloodGroup: "B-",
    contact: "019XXXXXXXX",
    lastDonation: "2023-08-14",
    location: "Khulna",
  },
];

// Blood groups and locations dropdown options
const bloodGroups = ["All", "A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const locations = [
  "All",
  "Dhaka",
  "Chittagong",
  "Sylhet",
  "Khulna",
  "Rajshahi",
];

export default function BloodDonations() {
  const [donors, setDonors] = useState(initialDonors);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    bloodGroup: "",
    contact: "",
    lastDonation: "",
    location: "",
  });

  const [filterBloodGroup, setFilterBloodGroup] = useState("All");
  const [filterLocation, setFilterLocation] = useState("All");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const openModal = () => setModalOpen(true);
  const closeModal = () => {
    setModalOpen(false);
    setFormData({
      name: "",
      bloodGroup: "",
      contact: "",
      lastDonation: "",
      location: "",
    });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.bloodGroup.trim() ||
      !formData.contact.trim() ||
      !formData.lastDonation.trim() ||
      !formData.location.trim()
    ) {
      alert("সব তথ্য পূরণ করুন | Please fill all fields.");
      return;
    }
    const newDonor = {
      id: donors.length + 1,
      ...formData,
    };
    setDonors((prev) => [...prev, newDonor]);
    alert("রক্তদাতার তথ্য সফলভাবে যুক্ত হয়েছে | Donor added successfully!");
    closeModal();
  };

  // Filter donors by selected blood group and location
  const filteredDonors = donors.filter((donor) => {
    const matchBloodGroup =
      filterBloodGroup === "All" || donor.bloodGroup === filterBloodGroup;
    const matchLocation =
      filterLocation === "All" || donor.location === filterLocation;
    return matchBloodGroup && matchLocation;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredDonors.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentDonors = filteredDonors.slice(startIndex, startIndex + pageSize);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto mb-12">
      <h2 className="text-3xl font-bold text-red-700 text-center mb-6">
        রক্তদান | Blood Donations
      </h2>

      <div className="flex justify-between mb-4 flex-wrap gap-4">
        <button
          onClick={openModal}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          নতুন রক্তদাতা যুক্ত করুন | Add New Donor
        </button>

        {/* Filters */}
        <div className="flex gap-4 flex-wrap">
          <select
            className="border rounded px-3 py-2"
            value={filterBloodGroup}
            onChange={(e) => {
              setFilterBloodGroup(e.target.value);
              setCurrentPage(1); // reset page on filter change
            }}
          >
            {bloodGroups.map((bg) => (
              <option key={bg} value={bg}>
                {bg === "All" ? "সব রক্তের গ্রুপ | All Blood Groups" : bg}
              </option>
            ))}
          </select>

          <select
            className="border rounded px-3 py-2"
            value={filterLocation}
            onChange={(e) => {
              setFilterLocation(e.target.value);
              setCurrentPage(1); // reset page on filter change
            }}
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc === "All" ? "সব স্থান | All Locations" : loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-gray-300 bg-white shadow-md rounded-lg">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="px-4 py-2 text-left">নাম | Name</th>
              <th className="px-4 py-2 text-center">
                রক্তের গ্রুপ | Blood Group
              </th>
              <th className="px-4 py-2 text-center">যোগাযোগ | Contact</th>
              <th className="px-4 py-2 text-center">
                সর্বশেষ রক্তদান | Last Donation
              </th>
              <th className="px-4 py-2 text-center">অবস্থান | Location</th>
            </tr>
          </thead>
          <tbody>
            {currentDonors.length > 0 ? (
              currentDonors.map((donor) => (
                <tr key={donor.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{donor.name}</td>
                  <td className="px-4 py-2 text-center font-semibold">
                    {donor.bloodGroup}
                  </td>
                  <td className="px-4 py-2 text-center">{donor.contact}</td>
                  <td className="px-4 py-2 text-center">
                    {donor.lastDonation}
                  </td>
                  <td className="px-4 py-2 text-center">{donor.location}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-500">
                  কোন রক্তদাতা পাওয়া যায়নি | No donors found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded border ${
              currentPage === 1
                ? "cursor-not-allowed text-gray-400 border-gray-300"
                : "hover:bg-red-600 hover:text-white border-red-600 text-red-600"
            }`}
          >
            পূর্ববর্তী | Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i + 1}
              onClick={() => goToPage(i + 1)}
              className={`px-3 py-1 rounded border ${
                currentPage === i + 1
                  ? "bg-red-600 text-white border-red-600"
                  : "hover:bg-red-600 hover:text-white border-red-600 text-red-600"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded border ${
              currentPage === totalPages
                ? "cursor-not-allowed text-gray-400 border-gray-300"
                : "hover:bg-red-600 hover:text-white border-red-600 text-red-600"
            }`}
          >
            পরবর্তী | Next
          </button>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center px-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-red-700">
              নতুন রক্তদাতা যুক্ত করুন | Add New Donor
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="নাম | Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="text"
                name="bloodGroup"
                placeholder="রক্তের গ্রুপ | Blood Group (e.g. A+)"
                value={formData.bloodGroup}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="tel"
                name="contact"
                placeholder="যোগাযোগ নম্বর | Contact Number"
                value={formData.contact}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="date"
                name="lastDonation"
                value={formData.lastDonation}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="text"
                name="location"
                placeholder="অবস্থান | Location (e.g. Dhaka)"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <div className="flex justify-between mt-4">
                <button
                  type="submit"
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  যুক্ত করুন | Add Donor
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                >
                  বাতিল করুন | Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
