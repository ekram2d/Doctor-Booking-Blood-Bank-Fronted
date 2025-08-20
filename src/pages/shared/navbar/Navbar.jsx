import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

// "Health Check" এর বাংলা অর্থ হলো "স্বাস্থ্য পরীক্ষা"
return (
	<nav className="bg-white border-gray-200 dark:bg-gray-900">
		<div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
			{/* বাম পাশে: লোগো */}
			<div className="flex items-center space-x-3">
				<Link to="/" className="flex items-center">
					<img
						src="https://flowbite.com/docs/images/logo.svg"
						className="h-8"
						alt="Flowbite Logo"
					/>
					<span className="text-2xl font-semibold ml-2 dark:text-white">
						মহামায়া হেলথ | Mohamaya Health
					</span>
				</Link>
			</div>

			{/* ডান পাশে: ন্যাভ লিংক ও টগল */}
			<div className="flex items-center space-x-4">
				{/* মোবাইল টগল বাটন */}
				<button
					onClick={() => setIsOpen(!isOpen)}
					type="button"
					className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
					aria-controls="navbar-default"
					aria-expanded={isOpen}
				>
					<svg
						className="w-5 h-5"
						aria-hidden="true"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 17 14"
					>
						<path
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							d="M1 1h15M1 7h15M1 13h15"
						/>
					</svg>
				</button>

				{/* ন্যাভিগেশন লিংকসমূহ */}
				<div
					className={`${isOpen ? "block" : "hidden"} md:block`}
					id="navbar-default"
				>
					<ul className="font-medium flex flex-col md:flex-row md:space-x-6 md:items-center md:mt-0 mt-3 bg-white md:bg-transparent rounded-lg md:rounded-none md:border-0 border border-gray-200 md:dark:bg-transparent dark:bg-gray-800 md:dark:bg-gray-900">
						<li>
							<Link
								to="/"
								className="block py-2 px-3 text-blue-700 md:text-blue-700 dark:text-white"
							>
								হোম | Home
							</Link>
						</li>

						<li>
							<Link
								to="/labtests"
								className="block py-2 px-3 text-gray-700 hover:text-blue-700 dark:text-white"
							>
								সেবাসমূহ | LabTests
							</Link>
						</li>
						<li>
							<Link
								to="/health-check"
								className="block py-2 px-3 text-gray-700 hover:text-blue-700 dark:text-white"
							>
								স্বাস্থ্য পরীক্ষা | Health Check
							</Link>
						</li>
						<li>
							<Link
								to="/blood-donate"
								className="block py-2 px-3 text-gray-700 hover:text-blue-700 dark:text-white"
							>
								রক্তদান | Blood Donate
							</Link>
						</li>
						<li>
							<Link
								to="/about"
								className="block py-2 px-3 text-gray-700 hover:text-blue-700 dark:text-white"
							>
								আমাদের সম্পর্কে | About
							</Link>
						</li>

						<li>
							<Link
								to="/contact"
								className="block py-2 px-3 text-gray-700 hover:text-blue-700 dark:text-white"
							>
								যোগাযোগ | Contact
							</Link>
						</li>
						<li>
							<Link
								to="/login"
								className="block py-2 px-3 text-gray-700 hover:text-blue-700 dark:text-white"
							>
								লগইন | Login
							</Link>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</nav>
);
};

export default Navbar;
