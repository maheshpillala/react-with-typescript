import React from "react";
import { BrowserRouter as Router, Link, Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Logout from "./Logout";
import { Contact1 } from "./Contact";
import { Contact2 } from "./Contact";
import { ContactDetail } from "./Contact";

const AppRouter = () => {
	return (
		<Router>
			<nav>
				<Link to="/">Home</Link>&nbsp;&nbsp;
				<Link to="about">About US</Link>&nbsp;&nbsp;
				<Link to="contact">Contact Us</Link>&nbsp;&nbsp;
				<Link to="logout">Logout</Link>
			</nav>

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/contact" element={<Contact />}>
					<Route index element={<p>Select a contact option</p>} />
					<Route path="contact1" element={<Contact1 />} />
					<Route path="contact2" element={<Contact2 />} />
					<Route path=":id" element={<ContactDetail />} />
				</Route>
				<Route path="/logout" element={<Logout />} />
				<Route path="*" element={<h2>404 Not Found !</h2>} />
			</Routes>
		</Router>
	);
};

export default AppRouter;
