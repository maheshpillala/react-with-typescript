import React, { useState, useEffect } from "react";

const useDebounceHook = (search, delay = 5000) => {
	const [data, setData] = useState("");
	useEffect(() => {
		const intervalId = setTimeout(() => {
			setData(search);
		}, delay);

		return () => clearTimeout(intervalId);
	}, [search, delay]);
	return data;
};

export default useDebounceHook;
