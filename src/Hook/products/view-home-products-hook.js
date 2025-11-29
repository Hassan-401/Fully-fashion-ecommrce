import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAllProducts } from "../../Redux/Actions/productsActions";
const ViewHomeProductsHook = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getAllProducts());
	}, []);
	const allProducts = useSelector((state) => state.allProducts.allProducts);
	let items = [];
	if (allProducts.data) {
		items = allProducts.data.slice(0, 4);
	} else {
		items = [];
	}
	return [items];
};

export default ViewHomeProductsHook;
