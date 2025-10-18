import React, { useState, useEffect } from "react";
// import axios from "axios";

const useFetchData = (URL, options) => {
	const { method } = options;
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	// const [results, setResults] = useState([]);

	useEffect(() => {
		const fetchData = async () => {
			setLoading(true);
			try {
				const response = await fetch(URL, {
					method,
				});
				const data = await response.json();
				setData(data);
				setLoading(false);
			} catch (err) {
				setError(err);
				setLoading(false);
			}
		};
		fetchData();
		// Promise.all -> all promises should be resolved -> fails if atleast one rejected also
		// Promise.all([
		// 	fetch("https://jsonplaceholder.typicode.com/todos?_limit=2").then((res) =>
		// 		res.json()
		// 	),
		// 	fetch("https://jsonplaceholder.typicode.com/users?_limit=2").then((res) =>
		// 		res.json()
		// 	),
		// 	// fetch("https://jsonplaceholder.typicode.com").then((res) => res.json()),
		// ])
		// 	.then(([res1, res2]) => console.log([res1, res2]))
		// 	.catch((err) => console.log(err));

		//Promies.allSettled -> returns the status and data of all promises irrespective of either resolved or rejected -> fails if all should be rejected

		// Promise.allSettled([
		// 	fetch("https://jsonplaceholder.typicode.com/todos?_limit=2").then((res) =>
		// 		res.json()
		// 	),
		// 	fetch("https://jsonplaceholder.typicode.com/users?_limit=2").then((res) =>
		// 		res.json()
		// 	),
		// 	fetch("https://jsonplaceholder.typicode.com").then((res) => res.json()),
		// ])
		// 	.then(([res1, res2, res3]) => console.log([res1, res2, res3]))
		// 	.catch((err) => console.log(err));

		//Promise.any -> returns the first resolved promise -> fails if all rejected
		// Promise.any([
		// 	fetch("https://jsonplaceholder.typicode.com/todos?_limit=2").then((res) =>
		// 		res.json()
		// 	),
		// 	fetch("https://jsonplaceholder.typicode.com/users?_limit=2").then((res) =>
		// 		res.json()
		// 	),
		// 	fetch("https://jsonplaceholder.typicode.com").then((res) => res.json()),
		// ])
		// 	.then((res1) => console.log(res1))
		// 	.catch((err) => console.log(err));

		//Promise.race -> returns first promise which is either resolved or rejected -> fails if all rejected
		// Promise.race([
		// 	fetch("https://jsonplaceholder.typicode.com/todos?_limit=2").then((res) =>
		// 		res.json()
		// 	),
		// 	fetch("https://jsonplaceholder.typicode.com/users?_limit=2").then((res) =>
		// 		res.json()
		// 	),
		// 	fetch("https://jsonplaceholder.typicode.com").then((res) => res.json()),
		// ])
		// 	.then((res1) => console.log(res1))
		// 	.catch((err) => console.log(err));
	}, [URL]);

	return [data, loading, error];
};

export default useFetchData;
