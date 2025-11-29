import React from "react";
import UserAllOrderItem from "./UserAllOrderItem";
import { Row } from "react-bootstrap";

const UserAllOrder = () => {
	return (
		<div>
			<div className="admin-content-text pb-4">Welcome David</div>
			<Row className="justify-content-between">
				<UserAllOrderItem />
				<UserAllOrderItem />
				<UserAllOrderItem />
			</Row>
		</div>
	);
};

export default UserAllOrder;
