import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
	getOneProduct,
	getProductsLike,
} from "../../Redux/Actions/productsActions";
import mobile from "../../images/mobile.png";
import { getOneCategory } from "../../Redux/Actions/categoryActinos";
import { ListGroup } from "react-bootstrap";
import { getOneBrand } from "../../Redux/Actions/brandActions";

const ViewProductsDetailsHook = (prodId) => {
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getOneProduct(prodId));
	}, []);
	const oneProducts = useSelector((state) => state.allProducts.oneProduct);
	const oneCategory = useSelector((state) => state.allCategory.oneCategory);
	const oneBrand = useSelector((state) => state.allBrand.oneBrand);
	const productsLike = useSelector((state) => state.allProducts.productsLike);
	// to show products item
	let item = [];
	if (oneProducts.data) {
		item = oneProducts.data;
	} else {
		item = [];
	}

	// to send the category id to reducer
	useEffect(() => {
		if (item.category) {
			dispatch(getOneCategory(item.category));
			dispatch(getProductsLike(item.category));
		}
		if (item.brand) {
			dispatch(getOneBrand(item.brand));
		}
	}, [item]);

	// to show images
	let images = [];
	if (item.images) {
		images = item.images.map((img) => {
			return { original: img };
		});
	} else {
		images = [{ original: `${mobile}` }];
	}

	// to show category
	let cat = [];
	if (oneCategory.data) {
		cat = oneCategory.data;
	} else {
		cat = [];
	}
	// to show Brand
	let brand = [];
	if (oneBrand.data) {
		brand = oneBrand.data;
	} else {
		brand = [];
	}
	// to show Products Like
	let prod = [];
	if (productsLike) {
		prod = productsLike.data;
	} else {
		prod = [];
	}

	return [item, images, cat, brand, prod];
};

export default ViewProductsDetailsHook;
