import React from "react";

export default function DoctorCard({ doctor, onBook }) {
  return (
    <div className="bg-white border rounded-xl shadow hover:shadow-xl transition duration-300 p-4">
      <img
        src={doctor.image}
        alt={doctor.name_en}
        className="w-24 h-24 rounded-full mx-auto mb-3 object-cover border-2 border-blue-400"
      />
      <div className="text-center">
        <h4 className="text-lg font-bold text-gray-800">{doctor.name_en}</h4>
        <p className="text-sm text-gray-500">{doctor.name_bn}</p>
        <p className="text-sm text-gray-600 mb-3">{doctor.title}</p>
        {onBook && (
          <button
            onClick={() => onBook(doctor)}
            className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 text-sm"
          >
            অ্যাপয়েন্টমেন্ট দিন | Book Now
          </button>
        )}
      </div>
    </div>
  );
}
