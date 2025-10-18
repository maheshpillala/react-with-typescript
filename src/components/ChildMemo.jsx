import React from "react";

const ChildMemo = React.memo(() => {
	console.log("ChildMemo rendered.....................");
	return <div>ChildMemo</div>;
});

export default ChildMemo;
