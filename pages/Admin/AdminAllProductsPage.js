import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import AdminSideBar from "../../components/Admin/AdminSideBar";
import Pagination from "../../components/Util/Pagination";
import AdminAllProducts from "../../components/Admin/AdminAllProducts";
import ViewProductAdminHook from "../../Hook/admin/view-product-admin-hook";
import { useDispatch } from "react-redux";
import { getAllProductsPage } from "../../Redux/Actions/productsActions";

const AdminAllProductsPage = () => {
	const dispatch = useDispatch();
	const [items, pagination, onPress] = ViewProductAdminHook();
	if (pagination) console.log(pagination);

	//page count
	var pageCount = 0;
	if (pagination) {
		pageCount = pagination;
	} else {
		pageCount = 0;
	}

	return (
		<Container>
			<Row className="py-3">
				<Col sm="3" xs="2" md="2">
					<AdminSideBar />
				</Col>

				<Col sm="9" xs="10" md="10">
					<AdminAllProducts products={items} />
					<Pagination pageCount={pageCount} onPress={onPress} />
				</Col>
			</Row>
		</Container>
	);
};

export default AdminAllProductsPage;
