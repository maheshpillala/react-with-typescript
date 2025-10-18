import React from "react";
import ThemeContext from "./ThemeContext";
import CompX from "./CompX";

const ThemeToggle = () => {
	const { theme, themeToggler } = React.useContext(ThemeContext);

	return (
		<div>
			<h2>{theme}</h2>
			<button onClick={themeToggler}>Click</button>
			<CompX />
		</div>
	);
};

export default ThemeToggle;
