import React, { useState } from "react";

const healthCheckData = {
  women: {
    image:
      "https://images.unsplash.com/photo-1588776814546-c7d597fd4a48?auto=format&fit=crop&w=800&q=80",
    packages: [
      {
        id: 1,
        name_en: "Women's Wellness Panel",
        name_bn: "মহিলাদের সুস্থতা প্যাকেজ",
        price: 1500,
        description:
          "Comprehensive tests focused on women’s overall health and wellness.",
        image:
          "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=80&q=80",
      },
      {
        id: 2,
        name_en: "Hormone Balance Check",
        name_bn: "হরমোন ব্যালেন্স চেক",
        price: 1200,
        description: "Tests to monitor hormone levels and balance in the body.",
        image:
          "https://images.unsplash.com/photo-1588776814546-c7d597fd4a48?auto=format&fit=crop&w=80&q=80",
      },
    ],
  },
  men: {
    image:
      "https://images.unsplash.com/photo-1550831107-9b0f86d8f77f?auto=format&fit=crop&w=800&q=80",
    packages: [
      {
        id: 3,
        name_en: "Men's Fitness Package",
        name_bn: "পুরুষদের ফিটনেস প্যাকেজ",
        price: 1400,
        description: "Complete fitness and health checkup for men.",
        image:
          "https://images.unsplash.com/photo-1550831107-9b0f86d8f77f?auto=format&fit=crop&w=80&q=80",
      },
      {
        id: 4,
        name_en: "Prostate Checkup",
        name_bn: "প্রোস্টেট চেকআপ",
        price: 1000,
        description: "Screening tests for prostate health.",
        image:
          "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=80&q=80",
      },
    ],
  },
  special: {
    image:
      "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=800&q=80",
    packages: [
      {
        id: 5,
        name_en: "Senior Citizen Package",
        name_bn: "বয়স্কদের প্যাকেজ",
        price: 1300,
        description:
          "Health checkup package specially designed for senior citizens.",
        image:
          "https://images.unsplash.com/photo-1588776814546-c7d597fd4a48?auto=format&fit=crop&w=80&q=80",
      },
      {
        id: 6,
        name_en: "Diabetes Monitoring",
        name_bn: "ডায়াবেটিস পর্যবেক্ষণ",
        price: 800,
        description: "Regular monitoring for diabetic patients.",
        image:
          "https://images.unsplash.com/photo-1550831107-9b0f86d8f77f?auto=format&fit=crop&w=80&q=80",
      },
    ],
  },
};

const allPackages = [
  ...healthCheckData.women.packages,
  ...healthCheckData.men.packages,
  ...healthCheckData.special.packages,
];

export default function HealthChecks() {
  const [cart, setCart] = useState([]);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    date: "",
    time: "",
  });

  const handleAddToCartClick = (pkg) => {
    setSelectedPackage(pkg);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedPackage(null);
    setFormData({ name: "", mobile: "", date: "", time: "" });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.mobile.trim() ||
      !formData.date ||
      !formData.time
    ) {
      alert("সব তথ্য সঠিকভাবে পূরণ করুন। Please fill in all fields.");
      return;
    }

    if (!cart.includes(selectedPackage.id)) {
      setCart([...cart, selectedPackage.id]);
    }
    alert(
      `প্যাকেজ বুক হয়েছে: ${selectedPackage.name_en}\nThank you for booking!`
    );
    closeModal();
  };

  const renderSection = (titleBn, titleEn, data) => (
    <section className="mb-12">
      <h3 className="text-2xl font-semibold text-blue-700 mb-4">
        {titleBn} | {titleEn}
      </h3>
      <div className="mb-6 flex justify-center">
        <img
          src={data.image}
          alt={`${titleEn} image`}
          className="rounded-xl shadow-lg max-h-48 object-cover"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-gray-300 bg-white shadow-md rounded-lg">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-2 text-left">ছবি | Image</th>
              <th className="px-4 py-2 text-left">নাম | Package Name</th>
              <th className="px-4 py-2 text-left">বিবরণ | Description</th>
              <th className="px-4 py-2 text-center">মূল্য | Price (৳)</th>
              <th className="px-4 py-2 text-center">কার্টে যোগ করুন</th>
            </tr>
          </thead>
          <tbody>
            {data.packages.map((pkg) => (
              <tr key={pkg.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">
                  <img
                    src={pkg.image}
                    alt={pkg.name_en}
                    className="w-16 h-16 rounded object-cover"
                  />
                </td>
                <td className="px-4 py-2">
                  <div>
                    <div className="font-semibold">{pkg.name_en}</div>
                    <div className="text-sm text-gray-600">{pkg.name_bn}</div>
                  </div>
                </td>
                <td className="px-4 py-2 text-gray-700">{pkg.description}</td>
                <td className="px-4 py-2 text-center text-blue-700 font-semibold">
                  ৳ {pkg.price}
                </td>
                <td className="px-4 py-2 text-center">
                  {cart.includes(pkg.id) ? (
                    <button
                      className="bg-green-500 text-white px-4 py-1 rounded"
                      disabled
                    >
                      ✅ যুক্ত হয়েছে
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAddToCartClick(pkg)}
                      className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
                    >
                      কার্টে যোগ করুন | Add to Cart
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {data.packages.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-gray-500 py-6">
                  কোনো প্যাকেজ পাওয়া যায়নি | No packages found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-blue-700 text-center mb-10">
        স্বাস্থ্য পরীক্ষা প্যাকেজ | Health Check Packages
      </h2>

      <div className="text-right text-gray-700 mb-8">
        মোট কার্টে প্যাকেজ: <strong>{cart.length}</strong>
      </div>

      {renderSection(
        "মহিলাদের স্বাস্থ্য পরীক্ষা",
        "Women Health Checks",
        healthCheckData.women
      )}
      {renderSection(
        "পুরুষদের স্বাস্থ্য পরীক্ষা",
        "Men Health Checks",
        healthCheckData.men
      )}
      {renderSection(
        "বিশেষ স্বাস্থ্য পরীক্ষা",
        "Special Health Checks",
        healthCheckData.special
      )}

      {/* All Packages section without image */}
      <section className="mb-12">
        <h3 className="text-2xl font-semibold text-blue-700 mb-4">
          সব প্যাকেজ | All Packages
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-300 bg-white shadow-md rounded-lg">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-2 text-left">ছবি | Image</th>
                <th className="px-4 py-2 text-left">নাম | Package Name</th>
                <th className="px-4 py-2 text-left">বিবরণ | Description</th>
                <th className="px-4 py-2 text-center">মূল্য | Price (৳)</th>
                <th className="px-4 py-2 text-center">কার্টে যোগ করুন</th>
              </tr>
            </thead>
            <tbody>
              {allPackages.map((pkg) => (
                <tr key={pkg.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">
                    <img
                      src={pkg.image}
                      alt={pkg.name_en}
                      className="w-16 h-16 rounded object-cover"
                    />
                  </td>
                  <td className="px-4 py-2">
                    <div>
                      <div className="font-semibold">{pkg.name_en}</div>
                      <div className="text-sm text-gray-600">{pkg.name_bn}</div>
                    </div>
                  </td>
                  <td className="px-4 py-2 text-gray-700">{pkg.description}</td>
                  <td className="px-4 py-2 text-center text-blue-700 font-semibold">
                    ৳ {pkg.price}
                  </td>
                  <td className="px-4 py-2 text-center">
                    {cart.includes(pkg.id) ? (
                      <button
                        className="bg-green-500 text-white px-4 py-1 rounded"
                        disabled
                      >
                        ✅ যুক্ত হয়েছে
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAddToCartClick(pkg)}
                        className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
                      >
                        কার্টে যোগ করুন | Add to Cart
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal */}
      {modalOpen && selectedPackage && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center px-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-blue-700">
              বুকিং করুন: {selectedPackage.name_en}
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
                type="tel"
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
