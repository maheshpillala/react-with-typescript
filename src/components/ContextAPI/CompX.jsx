import React, { useContext } from "react";
import ThemeContext from "./ThemeContext";

const CompX = () => {
	const { theme } = useContext(ThemeContext);
	return <div>{theme}</div>;
};

export default CompX;
