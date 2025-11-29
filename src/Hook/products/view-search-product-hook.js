import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
	getAllProducts,
	getAllProductsPage,
	getAllProductsSearch,
} from "../../Redux/Actions/productsActions";
const ViewSearchProductsHook = () => {
	let limit = 10;
	const dispatch = useDispatch();

	const getProduct = async () => {
		getStorage();
		sortData();

		await dispatch(
			getAllProductsSearch(
				`sort=${sort}&limit=${limit}&keyword=${word}&${queryCat}&${queryBrand}${priceFromString}${priceToString}`
			)
		);
	};
	useEffect(() => {
		getProduct();
	}, []);

	let items = [];
	let results = 0;
	let pagination = [];

	const allProducts = useSelector((state) => state.allProducts.allProducts);

	try {
		if (allProducts.data) {
			items = allProducts.data;
		} else {
			items = [];
		}
	} catch (e) {}

	// pagination

	try {
		if (allProducts.paginationResult) {
			pagination = allProducts.paginationResult.numberOfPages;
		} else {
			pagination = [];
		}
	} catch (e) {}

	try {
		if (allProducts) {
			results = allProducts.results;
		} else {
			results = 0;
		}
	} catch (e) {}

	// on press method
	const onPress = (page) => {
		getStorage();
		sortData();
		dispatch(
			getAllProductsSearch(
				`sort=${sort}&limit=${limit}&page=${page}&keyword=${word}&${queryCat}&${queryBrand}${priceFromString}${priceToString}`
			)
		);
	};
	let word = "",
		queryCat = "",
		queryBrand = "",
		priceFrom = "",
		priceTo = "";
	let priceFromString = "",
		priceToString = "";
	const getStorage = () => {
		if (localStorage.getItem("searchWord") != null) {
			word = localStorage.getItem("searchWord");
		}
		if (localStorage.getItem("catChecked") != null) {
			queryCat = localStorage.getItem("catChecked");
		}
		if (localStorage.getItem("brandChecked") != null) {
			queryBrand = localStorage.getItem("brandChecked");
		}
		if (localStorage.getItem("priceFrom") != null) {
			priceFrom = localStorage.getItem("priceFrom");
		}
		if (localStorage.getItem("priceTo") != null) {
			priceTo = localStorage.getItem("priceTo");
		}

		if (priceFrom == "" || priceFrom <= 0) {
			priceFromString = "";
		} else {
			priceFromString = `&price[gte]=${priceFrom}`;
		}

		if (priceTo == "" || priceTo <= 0) {
			priceToString = "";
		} else {
			priceToString = `&price[lte]=${priceTo}`;
		}
	};
	let sortType = "";
	let sort;
	const sortData = () => {
		if (localStorage.getItem("sortType") !== null) {
			sortType = localStorage.getItem("sortType");
		} else {
			sortType = "";
		}

		if (sortType === "lowest to highest") {
			sort = "+price";
		} else if (sortType === "highest to lowest") {
			sort = "-price";
		} else if (sortType === "") {
			sort = "";
		} else if (sortType === "Most Seller") {
			sort = "-sold";
		} else if (sortType === "Highest rated") {
			sort = "-ratingsQuantity";
		}
	};

	return [items, pagination, onPress, getProduct, results];
};

export default ViewSearchProductsHook;
