import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCategory } from "../../Redux/Actions/categoryActinos";
import { getAllBrand } from "../../Redux/Actions/brandActions";
import { getOneCategory } from "../../Redux/Actions/subCategoryActinos";
import { creatProduct } from "../../Redux/Actions/productsActions";
import notify from "../../Hook/useNotification";

const AddProductsHook = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(getAllCategory());
		dispatch(getAllBrand());
	}, []);

	// get category state from redux
	const category = useSelector((state) => state.allCategory.category);
	// get brand state from redux
	const brand = useSelector((state) => state.allBrand.brand);
	// get subcategory state from redux
	const subcategory = useSelector((state) => state.allSubCategory.subcategory);

	const onSelect = (selectedList) => {
		setSelectedSubId(selectedList);
		console.log(selectedSubId);
	};
	const onRemove = (selectedList) => {
		setSelectedSubId(selectedList);
		console.log(selectedSubId);
	};
	const [options, setOptions] = useState([]);

	const [images, setImages] = useState([]);
	const [prodName, setProdName] = useState("");
	const [prodDescription, setProdDescription] = useState("");
	const [priceBefore, setPriceBefore] = useState("Price Before Discount");
	const [priceAfter, setPriceAfter] = useState("Price After Discount");
	const [qty, setQty] = useState("Available quantity");
	const [catId, setCatId] = useState("");
	const [brandId, setBrandId] = useState("");
	const [subCatId, setSubCatId] = useState([]);
	const [selectedSubId, setSelectedSubId] = useState([]);
	// to store all pick colors
	const [colors, setColors] = useState([]);
	// to show and hide color picker
	const [showColor, setShowColor] = useState(false);
	const [loading, setLoading] = useState(true);

	const handleProdName = (e) => {
		e.persist();
		setProdName(e.target.value);
	};
	const handleProdDes = (e) => {
		e.persist();
		setProdDescription(e.target.value);
	};
	const handlePriceBefore = (e) => {
		e.persist();
		setPriceBefore(e.target.value);
	};
	const handlePriceAfter = (e) => {
		e.persist();
		setPriceAfter(e.target.value);
	};
	const handleQty = (e) => {
		e.persist();
		setQty(e.target.value);
	};
	const handleShowColor = (e) => {
		e.persist();
		setShowColor(!showColor);
	};

	const handleChangeComplete = (color) => {
		setColors([...colors, color.hex]);
		setShowColor(!showColor);
	};

	const handleRemoveColor = (color) => {
		const newColors = colors.filter((e) => e !== color);
		setColors(newColors);
	};

	// when select category store id
	const onSelectCategory = async (e) => {
		if (e.target.value !== 0) {
			await dispatch(getOneCategory(e.target.value));
		}
		setCatId(e.target.value);
	};
	useEffect(() => {
		if (catId != 0) {
			if (subcategory.data) {
				setOptions(subcategory.data);
			}
		}
	});
	// when select brand store id
	const onSelectBrand = (e) => {
		setBrandId(e.target.value);
	};
	// to convert base 64 to file
	function dataURLtoFile(dataurl, filename) {
		var arr = dataurl.split(","),
			mime = arr[0].match(/:(.*?);/)[1],
			bstr = atob(arr[1]),
			n = bstr.length,
			u8arr = new Uint8Array(n);

		while (n--) {
			u8arr[n] = bstr.charCodeAt(n);
		}

		return new File([u8arr], filename, { type: mime });
	}

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (
			catId === 0 ||
			prodName === "" ||
			prodDescription === "" ||
			images.length <= 0 ||
			priceBefore <= 0
		) {
			notify("Please complete you data", "warn");
			return;
		}
		const imgCover = dataURLtoFile(images[0], Math.random() + ".png");
		const itemImages = Array.from(
			Array(Object.keys(images).length).keys()
		).map((item, index) => {
			return dataURLtoFile(images[index], Math.random() + ".png");
		});

		const formData = new FormData();
		formData.append("title", prodName);
		formData.append("description", prodDescription);
		formData.append("quantity", qty);
		formData.append("price", priceBefore);
		formData.append("category", catId);
		formData.append("imageCover", imgCover);
		formData.append("brand", brandId);
		colors.map((color) => formData.append("availableColors", color));
		selectedSubId.map((item) => formData.append("subcategory", item._id));
		itemImages.map((item) => formData.append("images", item));
		setLoading(true);
		await dispatch(creatProduct(formData));
		setLoading(false);
	};
	const products = useSelector((state) => state.allProducts.products);
	useEffect(() => {
		if (loading === false) {
			setCatId("");
			setColors([]);
			setImages([]);
			setProdName("");
			setProdDescription("");
			setPriceBefore("Price Before Discount");
			setPriceAfter("Price After Discount");
			setQty("Available quantity");
			setBrandId("0");
			setSelectedSubId([]);
			setTimeout(() => {
				setLoading(true);
			}, 1500);
			if (products) {
				if (products.status === 201) {
					notify("Added Successfully", "success");
				} else {
					notify("There is a problem", "error");
				}
			}
		}
	}, [loading]);
	return [
		images,
		prodName,
		prodDescription,
		priceBefore,
		priceAfter,
		qty,
		colors,
		showColor,
		handleChangeComplete,
		handleRemoveColor,
		onSelectCategory,
		onSelectBrand,
		handleSubmit,
		category,
		brand,
		onSelect,
		onRemove,
		options,
		handleProdName,
		handleProdDes,
		handlePriceBefore,
		handlePriceAfter,
		handleQty,
		handleShowColor,
		setImages,
	];
};

export default AddProductsHook;
