import React, { useEffect, useState } from "react";
import avatar from "../../images/avatar.png";
import { useDispatch, useSelector } from "react-redux";
import { createCategory } from "../../Redux/Actions/categoryActinos";
import "react-toastify/dist/ReactToastify.css";
import notify from "../../Hook/useNotification";
import { legacy_createStore } from "redux";
const AddCategoryHook = () => {
	const dispatch = useDispatch();
	const [img, setImg] = useState(avatar);
	const [name, setName] = useState("");
	const [selectedFile, setSelectedFile] = useState(null);
	const [loading, setLoading] = useState(true);
	const [isPress, setIsPress] = useState(false);

	const onChangeName = (e) => {
		e.persist();
		setName(e.target.value);
	};
	const onImageChange = (event) => {
		if (event.target.files && event.target.files[0]) {
			setImg(URL.createObjectURL(event.target.files[0]));
			setSelectedFile(event.target.files[0]);
		}
	};
	const res = useSelector((state) => state.allCategory.category);
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (name === "" || selectedFile === null) {
			console.log("please enter data");
			notify("please enter data", "warn");
			return;
		}
		const formData = new FormData();
		formData.append("name", name);
		formData.append("image", selectedFile);
		setLoading(true);
		setIsPress(true);
		await dispatch(createCategory(formData));
		setLoading(false);
	};
	useEffect(() => {
		if (loading === false) {
			setImg(avatar);
			setName("");
			setSelectedFile(null);
			console.log("Done");
			setLoading(true);
			setTimeout(() => {
				setIsPress(false);
			}, 1000);
			if (res.status) {
				console.log("Added succssfully");
				notify("Added successfully", "success");
			} else {
				console.log("problem happend when adding");
				notify("problem happend when adding", "error");
			}
		}
	}, [loading]);
	return [
		img,
		name,
		loading,
		isPress,
		onImageChange,
		handleSubmit,
		onChangeName,
	];
};

export default AddCategoryHook;
