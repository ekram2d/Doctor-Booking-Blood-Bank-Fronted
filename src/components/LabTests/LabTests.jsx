import React, { useState } from "react";

const labTestsData = [
  {
    id: 1,
    name_en: "Complete Blood Count (CBC)",
    name_bn: "পূর্ণ রক্ত গণনা (CBC)",
    price: 450,
  },
  {
    id: 2,
    name_en: "Blood Sugar (Fasting)",
    name_bn: "রক্তে চিনি (অপুষ্ট অবস্থায়)",
    price: 200,
  },
  {
    id: 3,
    name_en: "Liver Function Test (LFT)",
    name_bn: "লিভার ফাংশন টেস্ট (LFT)",
    price: 900,
  },
  {
    id: 4,
    name_en: "Thyroid Profile (T3, T4, TSH)",
    name_bn: "থাইরয়েড প্রোফাইল (T3, T4, TSH)",
    price: 850,
  },
  {
    id: 5,
    name_en: "Urine Routine",
    name_bn: "মূত্র পরীক্ষার নিয়ম",
    price: 300,
  },
  {
    id: 6,
    name_en: "Kidney Function Test (KFT)",
    name_bn: "কিডনি ফাংশন টেস্ট",
    price: 950,
  },
  { id: 7, name_en: "Blood Urea", name_bn: "ব্লাড ইউরিয়া", price: 350 },
  {
    id: 8,
    name_en: "Serum Creatinine",
    name_bn: "সিরাম ক্রিয়েটিনিন",
    price: 400,
  },
];

export default function LabTests() {
  const [cart, setCart] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);
  const [visiblePriceId, setVisiblePriceId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    date: "",
    time: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const testsPerPage = 4;

  const openModal = (test) => {
    setSelectedTest(test);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setFormData({ name: "", mobile: "", date: "", time: "" });
  };

  const handleAddToCart = (test) => {
    openModal(test);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cart.includes(selectedTest.id)) {
      setCart([...cart, selectedTest.id]);
    }
    alert("Test booked successfully!");
    closeModal();
  };

  const indexOfLastTest = currentPage * testsPerPage;
  const indexOfFirstTest = indexOfLastTest - testsPerPage;
  const currentTests = labTestsData.slice(indexOfFirstTest, indexOfLastTest);
  const totalPages = Math.ceil(labTestsData.length / testsPerPage);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-blue-700 text-center mb-4">
        ল্যাব টেস্ট | Lab Tests
      </h2>

      <div className="text-right text-gray-700 mb-4">
        মোট টেস্ট কার্টে: <strong>{cart.length}</strong>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-gray-300 bg-white shadow-md rounded-lg">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-2 text-left">নাম | Test Name</th>
              <th className="px-4 py-2">মূল্য | Price (৳)</th>
              <th className="px-4 py-2 text-center">বুক টেস্ট</th>
            </tr>
          </thead>
          <tbody>
            {currentTests.map((test) => (
              <tr key={test.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">
                  <div>
                    <div className="font-semibold">{test.name_en}</div>
                    <div className="text-sm text-gray-600">{test.name_bn}</div>
                  </div>
                </td>
                <td className="px-4 py-2 text-center">
                  {visiblePriceId === test.id ? (
                    <span className="text-blue-700 font-semibold">
                      ৳ {test.price}
                    </span>
                  ) : (
                    <button
                      onClick={() => setVisiblePriceId(test.id)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Show Price
                    </button>
                  )}
                </td>
                <td className="px-4 py-2 text-center">
                  {cart.includes(test.id) ? (
                    <button
                      className="bg-green-500 text-white px-4 py-1 rounded"
                      disabled
                    >
                      ✅ যুক্ত হয়েছে
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAddToCart(test)}
                      className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
                    >
                      বুক টেস্ট
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => setCurrentPage(pageNum)}
            className={`px-3 py-1 rounded ${
              currentPage === pageNum
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {pageNum}
          </button>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && selectedTest && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-blue-700">
              টেস্ট বুক করুন: {selectedTest.name_en}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="আপনার নাম | Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="text"
                name="mobile"
                placeholder="মোবাইল নম্বর | Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
              <div className="flex justify-between mt-4">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  কনফার্ম করুন | Confirm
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
