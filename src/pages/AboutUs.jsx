import React from "react";
import { FaHeartbeat, FaUsers, FaStethoscope, FaPhone } from "react-icons/fa";

const teamMembers = [
  {
    id: 1,
    name: "Dr. Nusrat Jahan",
    designation_bn: "প্রধান চিকিৎসক",
    designation_en: "Chief Medical Officer",
    phone: "+8801700000001",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "Dr. Mahmud Hasan",
    designation_bn: "সহকারী ডাক্তার",
    designation_en: "Assistant Physician",
    phone: "+8801700000002",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 3,
    name: "Sabina Akter",
    designation_bn: "ম্যানেজমেন্ট অফিসার",
    designation_en: "Management Officer",
    phone: "+8801700000003",
    image: "https://randomuser.me/api/portraits/women/47.jpg",
  },
];

export default function AboutUs() {
  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* About Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-700">
            আমাদের সম্পর্কে | About Us
          </h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            মহামায়া হেলথ একটি আধুনিক স্বাস্থ্যসেবা প্রতিষ্ঠান যা সেবার গুণগত
            মানে বিশ্বাস করে। We are dedicated to delivering reliable,
            affordable, and compassionate healthcare services to everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <div>
            <img
              src="https://img.freepik.com/free-vector/medical-team-concept-illustration_114360-5157.jpg"
              alt="Healthcare team"
              className="rounded-xl shadow-md"
            />
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600 text-xl">
                <FaHeartbeat />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800">
                  বিশ্বস্ত স্বাস্থ্যসেবা | Trusted Healthcare
                </h4>
                <p className="text-gray-600">
                  আমরা গুণগত এবং সময়োপযোগী চিকিৎসা সেবা দিয়ে থাকি। We focus on
                  quality and timely care where your health is our priority.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-100 p-3 rounded-full text-green-600 text-xl">
                <FaStethoscope />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800">
                  দক্ষ ডাক্তার ও প্রযুক্তি | Expert Doctors & Tech
                </h4>
                <p className="text-gray-600">
                  আধুনিক প্রযুক্তি ও অভিজ্ঞ ডাক্তারদের সমন্বয়ে আমরা সেবা দেই। We
                  use modern tools and trained professionals.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-yellow-100 p-3 rounded-full text-yellow-600 text-xl">
                <FaUsers />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800">
                  সাশ্রয়ী ও সহজ অ্যাক্সেস | Affordable & Accessible
                </h4>
                <p className="text-gray-600">
                  আমাদের লক্ষ্য কম খরচে সেবা পৌঁছানো। We aim to deliver
                  affordable healthcare to all.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-10">
          <h3 className="text-3xl font-bold text-blue-700">
            আমাদের টিম | Meet Our Team
          </h3>
          <p className="mt-2 text-gray-600">
            স্বাস্থ্যসেবায় নিবেদিত অভিজ্ঞ ও আন্তরিক টিম সদস্যগণ
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-lg shadow-md p-4 text-center hover:shadow-lg transition"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h4 className="text-lg font-semibold text-gray-800">
                {member.name}
              </h4>
              <p className="text-sm text-gray-600">
                {member.designation_bn} | {member.designation_en}
              </p>
              <p className="text-gray-500 text-sm mt-1 flex justify-center items-center gap-1">
                <FaPhone /> {member.phone}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
