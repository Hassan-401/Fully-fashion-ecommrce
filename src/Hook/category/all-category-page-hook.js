import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
	getAllCategory,
	getAllCategoryPage,
} from "../../Redux/Actions/categoryActinos";

const AllCategoryPageHook = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getAllCategory(3));
	}, []);
	const getPage = (page) => {
		dispatch(getAllCategoryPage(page));
	};

	const category = useSelector((state) => state.allCategory.category);
	const loading = useSelector((state) => state.allCategory.loading);

	let pageCount = 0;
	if (category.paginationResult) {
		pageCount = category.paginationResult.numberOfPages;
	}
	return [getPage, category, loading, pageCount];
};

export default AllCategoryPageHook;
