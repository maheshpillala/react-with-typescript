import React, { useCallback, useMemo } from "react";
import ChildMemo from "./ChildMemo";

const Memoization = () => {
	const [toggle, setToogle] = React.useState(false);
	const [count, setCount] = React.useState(5);

	const expensiveCount = useMemo(() => factorial(count), [count]); //useMemo runs while during the first render but useEffect runs after the first render
	// Only renders when the state changes which is passed to child comoponent

	function factorial(value) {
		console.log("enters..............");
		let result = 1;
		if (value === 0) return 0;
		else if (value === 1) return 1;
		else {
			for (let i = value; i >= 1; i--) {
				result = result * i;
			}
			return result;
		}
	}

	const clickHandler = useCallback(() => {
		//useCallback
		setCount((prev) => prev + 1);
	}, [count]);

	return (
		<div>
			<h3>Expensive Count: {expensiveCount}</h3>
			<h2>Memoization {toggle ? "TRUE" : "FALSE"}</h2>
			<button onClick={() => setToogle((prev) => !prev)}>Click</button>
			<ChildMemo onClick={clickHandler} />
		</div>
	);
};

export default Memoization;
