import React from "react";

const HOCAuth = (WrappedComponent) => {
	return (props) => {
		if (!props.isLoggedIn) {
			return <h2>Please log in to continue</h2>;
		}
		return <WrappedComponent {...props} />;
	};
};

const User = () => <h2>Welcome User</h2>;
const Admin = () => <h2>Welcome Admin</h2>;

const ProtectedUser = HOCAuth(User);
const ProtectedAdmin = HOCAuth(Admin);

const HOC = () => {
	return (
		<div>
			<ProtectedUser isLoggedIn={false} />
			<ProtectedAdmin isLoggedIn={true} />
		</div>
	);
};

export default HOC;
