import React, { useState, useEffect, useRef } from "react";
import useFetchData from "./CustomHooks/useFetchData";
import useDebounceHook from "./CustomHooks/useDebounceHook";

const AsyncCalls = () => {
	const [search, searchText] = useState("");
	const [filteredData, setFilteredData] = useState([]);

	const inputRef = useRef(null);
	let countRef = useRef(0);

	const [data, loading, error] = useFetchData(
		"https://jsonplaceholder.typicode.com/todos",
		{ method: "GET" }
	);
	// console.log({ data, loading, error });

	countRef.current += 1;
	useEffect(() => {
		// console.log("inputRef.current:", inputRef.current);
		if (inputRef.current) {
			inputRef.current.focus();
		}
	}, []);

	const delay = 3000;
	const debounceQuery = useDebounceHook(search, delay);

	useEffect(() => {
		const filterData =
			data &&
			data.filter((todo) =>
				todo.title.toLowerCase().startsWith(debounceQuery.toLowerCase())
			);
		// console.log({ data, filterData, debounceQuery });
		setFilteredData(filterData);
	}, [debounceQuery]);

	if (loading || error) {
		return <div>Loading...........</div>;
	}

	if (debounceQuery.length > 0 && filteredData.length === 0) {
		return <div>No Data Found.......!</div>;
	}

	return (
		<div>
			<input
				style={{ width: "300px", height: "20px" }}
				placeholder="Enter the title"
				value={search}
				ref={inputRef}
				onChange={(e) => searchText(e.target.value)}
			/>{" "}
			&nbsp;
			<span style={{ fontSize: "20px" }}>Render count: {countRef.current}</span>
			<ol>
				{filteredData &&
					filteredData.length > 0 &&
					filteredData.map((todo) => <li key={todo.id}>{todo.title}</li>)}
			</ol>
		</div>
	);
};

export default AsyncCalls;
