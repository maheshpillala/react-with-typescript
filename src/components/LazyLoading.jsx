import React, { useState, lazy, Suspense } from "react";

const LazyLoading = () => {
	const [display, setDisplay] = useState(false);

	const LazyComp = lazy(() => import("./CompExample"));

	return (
		<>
			<Suspense fallback={<div>Loading..........</div>}>
				{display && <LazyComp />}
			</Suspense>
			<button onClick={() => setDisplay((prev) => !prev)}>Load Comp</button>
		</>
	);
};

export { LazyLoading };
