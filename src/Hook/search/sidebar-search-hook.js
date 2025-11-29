import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCategory } from "../../Redux/Actions/categoryActinos";
import { getAllBrand } from "../../Redux/Actions/brandActions";
import ViewSearchProductsHook from "../products/view-search-product-hook";

const SidebarSearchHook = () => {
	const [items, pagination, onPress, getProduct, results] =
		ViewSearchProductsHook();
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getAllCategory());
		dispatch(getAllBrand());
	}, []);
	const allCat = useSelector((state) => state.allCategory.category);
	const allBrand = useSelector((state) => state.allBrand.brand);

	// to get category
	let category = [];
	if (allCat.data) {
		category = allCat.data;
	}
	// to get brand
	let brand = [];
	if (allBrand.data) {
		brand = allBrand.data;
	}

	// category
	var queryCat = "";
	const [catChecked, setCatChecked] = useState([]);

	const clickCategory = (e) => {
		let value = e.target.value;
		if (value === "0") {
			setCatChecked([]);
		} else {
			if (e.target.checked === true) {
				setCatChecked([...catChecked, value]);
			} else if (e.target.checked === false) {
				const newArray = catChecked.filter((e) => e !== value);

				setCatChecked(newArray);
			}
		}
	};
	useEffect(() => {
		console.log(catChecked);
		queryCat = catChecked.map((val) => "category[in][]=" + val).join("&");
		localStorage.setItem("catChecked", queryCat);
		setTimeout(() => {
			getProduct();
		}, 1000);
	}, [catChecked]);

	// brand
	var queryBrand = "";
	const [brandChecked, setBrandChecked] = useState([]);

	const clickBrand = (e) => {
		let value = e.target.value;
		if (value === "0") {
			setBrandChecked([]);
		} else {
			if (e.target.checked === true) {
				setBrandChecked([...brandChecked, value]);
			} else if (e.target.checked === false) {
				const newArray = brandChecked.filter((e) => e !== value);
				setBrandChecked(newArray);
			}
		}
	};
	useEffect(() => {
		queryBrand = brandChecked.map((val) => "brand[in][]=" + val).join("&");
		localStorage.setItem("brandChecked", queryBrand);
		setTimeout(() => {
			getProduct();
		}, 1000);
	}, [brandChecked]);

	const [from, setFrom] = useState(0);
	const [to, setTo] = useState(0);

	const priceFrom = (e) => {
		localStorage.setItem("priceFrom", e.target.value);
		setFrom(e.target.value);
	};
	const priceTo = (e) => {
		localStorage.setItem("priceTo", e.target.value);
		setTo(e.target.value);
	};

	useEffect(() => {
		getProduct();
	}, [from, to]);
	return [brand, category, clickCategory, clickBrand, priceFrom, priceTo];
};

export default SidebarSearchHook;
