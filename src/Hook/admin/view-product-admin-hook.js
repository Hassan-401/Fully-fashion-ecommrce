import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
	getAllProducts,
	getAllProductsPage,
} from "../../Redux/Actions/productsActions";
const ViewProductAdminHook = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getAllProducts(10));
	}, []);
	// on press method
	const onPress = async (page) => {
		await dispatch(getAllProductsPage(page, 10));
	};
	let items = [];
	let pagination = [];
	const allProducts = useSelector((state) => state.allProducts.allProducts);
	try {
		if (allProducts.data) {
			items = allProducts.data;
		} else {
			items = [];
		}

		// pagination
		if (allProducts.paginationResult) {
			pagination = allProducts.paginationResult.numberOfPages;
		} else {
			pagination = [];
		}
	} catch (e) {}

	return [items, pagination, onPress];
};

export default ViewProductAdminHook;
