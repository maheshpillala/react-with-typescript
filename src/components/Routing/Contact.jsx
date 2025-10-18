import React from "react";
import { Link, Outlet, useNavigate, useParams } from "react-router-dom";

export const Contact1 = () => {
	return <div>Contact 1</div>;
};

export const Contact2 = () => {
	return <div>Contact 2</div>;
};

export const ContactDetail = () => {
	const { id } = useParams();
	return <div>Contact Detail : {id}</div>;
};

const Contact = () => {
	const navigate = useNavigate();

	const clickHandler = () => {
		navigate("/");
	};
	return (
		<div>
			<h3>Contact Page</h3>
			<nav>
				<Link to="contact1">Contact1</Link>&nbsp;&nbsp;
				<Link to="contact2">Contact2</Link>&nbsp;&nbsp;
				<Link to="3">Contact Detail</Link>
			</nav>
			<Outlet />
			<button onClick={clickHandler}>Home</button>
		</div>
	);
};

export default Contact;
