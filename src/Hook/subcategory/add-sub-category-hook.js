import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCategory } from "../../Redux/Actions/categoryActinos";
import { createSubCategory } from "../../Redux/Actions/subCategoryActinos";
import notify from "../useNotification";
const AddSubCategoryHook = () => {
	const [id, setId] = useState("0");
	const [name, setName] = useState("");
	const [loading, setLoading] = useState(true);
	const dispatch = useDispatch();
	useEffect(() => {
		if (!navigator.onLine) {
			notify("There is a problem in internet connection", "error");
			return;
		}
		dispatch(getAllCategory());
	}, []);

	const category = useSelector((state) => state.allCategory.category);
	const handleChange = (e) => {
		console.log(e.target.value);
		setId(e.target.value);
	};
	const subCategory = useSelector((state) => state.allSubCategory.subcategory);
	const onChangeName = (e) => {
		e.persist();
		setName(e.target.value);
	};
	const handleSubmit = async (e) => {
		e.preventDefault();

		if (id === "0") {
			notify("Please choose category", "warn");
			return;
		}
		if (name === "") {
			notify("Please enter subcategory name", "warn");
			return;
		}
		setLoading(true);
		await dispatch(
			createSubCategory({
				name: name,
				category: id,
			})
		);
		setLoading(false);
	};
	useEffect(() => {
		if (loading === false) {
			setName("");
			setId("0");
			if (subCategory.status === 201) {
				notify("SubCategory added successfully", "success");
			} else if (
				subCategory ===
				"ErrorAxiosError: Request failed with status code 400"
			) {
				notify("Please enter another name", "warn");
			} else {
				notify("There is a problem on adding", "warn");
			}
			setLoading(true);
		}
	}, [loading]);
	return [
		id,
		name,
		loading,
		category,
		handleChange,
		subCategory,
		handleSubmit,
		onChangeName,
	];
};

export default AddSubCategoryHook;
