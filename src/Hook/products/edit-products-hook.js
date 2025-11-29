import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllCategory } from "../../Redux/Actions/categoryActinos";
import { getAllBrand } from "../../Redux/Actions/brandActions";
import { getOneCategory } from "../../Redux/Actions/subCategoryActinos";
import {
	getOneProduct,
	updateProduct,
} from "../../Redux/Actions/productsActions";
import notify from "../../Hook/useNotification";

const EditProductsHook = (id) => {
	const dispatch = useDispatch();
	useEffect(() => {
		const run = async () => {
			await dispatch(getOneProduct(id));
			await dispatch(getAllCategory());
			await dispatch(getAllBrand());
		};
		run();
	}, []);

	// get one product details
	const item = useSelector((state) => state.allProducts.oneProduct);
	// get last category state from redux
	const category = useSelector((state) => state.allCategory.category);
	// get brand state from redux
	const brand = useSelector((state) => state.allBrand.brand);
	// get subcategory state from redux
	const subcategory = useSelector((state) => state.allSubCategory.subcategory);

	const onSelect = (selectedList) => {
		setSelectedSubId(selectedList);
	};

	const onRemove = (selectedList) => {
		setSelectedSubId(selectedList);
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
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (item.data) {
			setImages(item.data.images);
			setProdName(item.data.title);
			setProdDescription(item.data.description);
			setPriceBefore(item.data.price);
			setQty(item.data.quantity);
			setCatId(item.data.category);
			setBrandId(item.data.brand);
			setColors(item.data.availableColors);
		}
	}, [item]);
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

	// to show and hide color picker
	const [showColor, setShowColor] = useState(false);
	// to store all pick colors
	const [colors, setColors] = useState([]);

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
		setCatId(e.target.value);
	};

	useEffect(() => {
		if (catId != 0) {
			const run = async () => {
				await dispatch(getOneCategory(catId));
			};
			run();
		}
	}, [catId]);

	useEffect(() => {
		if (subcategory) {
			setOptions(subcategory.data);
		}
	}, [subcategory]);

	// when select brand store id
	const onSelectBrand = (e) => {
		setBrandId(e.target.value);
	};

	//to convert base 64 to file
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

	//convert url to file
	const convertURLtoFile = async (url) => {
		const response = await fetch(url, { mode: "cors" });
		const data = await response.blob();
		const ext = url.split(".").pop();
		const filename = url.split("/").pop();
		const metadata = { type: `image/${ext}` };
		return new File([data], Math.random(), metadata);
	};

	// to save data
	//_______________________________________________________________________
	const handleSubmit = async (e) => {
		e.preventDefault();

		if (
			catId === 0 ||
			prodName === "" ||
			prodDescription === "" ||
			images.length <= 0 ||
			priceBefore <= 0
		) {
			notify("Please complete your data", "warn");
			return;
		}

		let imgCover;
		if (images[0].length <= 1000) {
			convertURLtoFile(images[0]).then((val) => (imgCover = val));
		} else {
			imgCover = dataURLtoFile(images[0], Math.random() + ".png");
		}

		let itemImages = [];
		//convert array of base 64 image to file
		Array.from(Array(Object.keys(images).length).keys()).map(
			(item, index) => {
				if (images[index].length <= 1000) {
					convertURLtoFile(images[index]).then((val) =>
						itemImages.push(val)
					);
				} else {
					itemImages.push(
						dataURLtoFile(images[index], Math.random() + ".png")
					);
				}
			}
		);

		const formData = new FormData();
		formData.append("title", prodName);
		formData.append("description", prodDescription);
		formData.append("quantity", qty);
		formData.append("price", priceBefore);

		formData.append("category", catId);
		formData.append("brand", brandId);

		setTimeout(() => {
			formData.append("imageCover", imgCover);
			itemImages.map((item) => formData.append("images", item));
		}, 1000);

		colors.map((color) => formData.append("availableColors", color));
		selectedSubId.map((item) => formData.append("subcategory", item._id));

		setTimeout(async () => {
			setLoading(true);
			await dispatch(updateProduct(id, formData));
			setLoading(false);
		}, 1000);
	};

	const product = useSelector((state) => state.allProducts.upadateProducts);

	useEffect(() => {
		if (loading === false) {
			setCatId(0);
			setColors([]);
			setImages([]);
			setProdName("");
			setProdDescription("");
			setPriceBefore("Price Before Discount");
			setPriceAfter("Price After Discount");
			setQty("Available quantity");
			setBrandId(0);
			setSelectedSubId([]);
			setTimeout(() => setLoading(true), 1500);

			if (product) {
				if (product.status === 200) {
					notify("Edited Successfully", "success");
				} else {
					notify("There is a problem", "error");
				}
			}
		}
	}, [loading]);
	return [
		catId,
		brandId,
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

export default EditProductsHook;
