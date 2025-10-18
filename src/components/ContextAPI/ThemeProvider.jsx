import React from "react";
import ThemeContext from "./ThemeContext";
import ThemeToggle from "./ThemeToggle";

const ThemeProvider = () => {
	const [theme, setTheme] = React.useState("white");

	const themeToggler = () => {
		setTheme((prev) => (prev === "white" ? "black" : "white"));
	};

	return (
		<ThemeContext.Provider value={{ theme, themeToggler }}>
			<ThemeToggle />
		</ThemeContext.Provider>
	);
};

export default ThemeProvider;
