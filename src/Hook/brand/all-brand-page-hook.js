import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
	getAllCategory,
	getAllCategoryPage,
} from "../../Redux/Actions/categoryActinos";
import { getAllBrand, getAllBrandPage } from "../../Redux/Actions/brandActions";

const AllBrandPageHook = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getAllBrand(3));
	}, []);
	const getPage = (page) => {
		dispatch(getAllBrandPage(page));
	};

	const brand = useSelector((state) => state.allBrand.brand);
	const loading = useSelector((state) => state.allBrand.loading);

	let pageCount = 0;
	if (brand.paginationResult) {
		pageCount = brand.paginationResult.numberOfPages;
	}
	return [getPage, brand, loading, pageCount];
};

export default AllBrandPageHook;
