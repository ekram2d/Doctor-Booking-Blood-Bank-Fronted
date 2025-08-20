import React, { useState } from "react";

export default function LoginPage() {
	const [formData, setFormData] = useState({ username: "", mobile: "", password: "" });
	const [error, setError] = useState("");

	const handleChange = (e) => {
		setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
		setError("");
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		const { username, mobile, password } = formData;
		if (!username || !mobile || !password) {
			setError("সব তথ্য পূরণ করুন | Please fill all fields.");
			return;
		}
		// Placeholder for actual login logic
		alert(`Logged in with\nইউজারনেম: ${username}\nমোবাইল: ${mobile}\nPassword: ${password}`);
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-blue-600 to-purple-700 px-4">
			<div className="bg-white rounded-xl shadow-xl max-w-md w-full p-8">
				<h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
					লগইন করুন | Login
				</h2>

				{error && (
					<p className="mb-4 text-center text-red-600 font-semibold">{error}</p>
				)}

				<form onSubmit={handleSubmit} className="space-y-6">
					<div>
						<label
							htmlFor="username"
							className="block mb-2 font-semibold text-gray-700"
						>
							ইউজারনেম | Username
						</label>
						<input
							type="text"
							id="username"
							name="username"
							value={formData.username}
							onChange={handleChange}
							placeholder="আপনার ইউজারনেম লিখুন | Enter your username"
							className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
							required
						/>
					</div>
					<div>
						<label
							htmlFor="mobile"
							className="block mb-2 font-semibold text-gray-700"
						>
							মোবাইল নম্বর | Mobile Number
						</label>
						<input
							type="tel"
							id="mobile"
							name="mobile"
							value={formData.mobile}
							onChange={handleChange}
							placeholder="আপনার মোবাইল নম্বর লিখুন | Enter your mobile number"
							className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
							required
						/>
					</div>

					<div>
						<label
							htmlFor="password"
							className="block mb-2 font-semibold text-gray-700"
						>
							পাসওয়ার্ড | Password
						</label>
						<input
							type="password"
							id="password"
							name="password"
							value={formData.password}
							onChange={handleChange}
							placeholder="আপনার পাসওয়ার্ড লিখুন | Enter your password"
							className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
							required
						/>
					</div>

					<button
						type="submit"
						className="w-full bg-blue-700 text-white py-3 rounded hover:bg-blue-800 transition"
					>
						লগইন করুন | Login
					</button>
				</form>

				<p className="mt-6 text-center text-gray-600">
					নতুন ব্যবহারকারী?{" "}
					<a href="/register" className="text-blue-700 hover:underline">
						রেজিস্টার করুন | Register
					</a>
				</p>
			</div>
		</div>
	);
}
