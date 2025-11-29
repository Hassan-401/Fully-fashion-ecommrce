import React, { useEffect, useState } from "react";
import { Row, Col, ListGroup } from "react-bootstrap";
import Multiselect from "multiselect-react-dropdown";
import avatar from "../../images/avatar.png";
import add from "../../images/add.png";
import MultiImageInput from "react-multiple-image-input";
import { useDispatch, useSelector } from "react-redux";
import { getAllCategory } from "../../Redux/Actions/categoryActinos";
import { getAllBrand } from "../../Redux/Actions/brandActions";
import { CompactPicker } from "react-color";
import { getOneCategory } from "../../Redux/Actions/subCategoryActinos";
import { creatProduct } from "../../Redux/Actions/productsActions";
import notify from "../../Hook/useNotification";
import { ToastContainer } from "react-toastify";
import AddProductsHook from "../../Hook/products/add-products-hook";
import { useParams } from "react-router-dom";
import EditProductsHook from "../../Hook/products/edit-products-hook";

const AdminEditProducts = () => {
	const { id } = useParams();
	const [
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
	] = EditProductsHook(id);
	return (
		<div>
			<Row className="justify-content-start ">
				<div className="admin-content-text pb-4">
					{" "}
					Edit Product {prodName}
				</div>
				<Col sm="8">
					<div className="text-form pb-2"> Products Image</div>

					<MultiImageInput
						images={images}
						setImages={setImages}
						theme={"light"}
						allowCrop={false}
						max={4}
						cropConfig={false}
					/>

					<input
						value={prodName}
						onChange={handleProdName}
						type="text"
						className="input-form d-block mt-3 px-3"
						placeholder="Product name"
					/>
					<textarea
						value={prodDescription}
						onChange={handleProdDes}
						className="input-form-area p-2 mt-3"
						rows="4"
						cols="50"
						placeholder="Product Description"
					/>
					<input
						value={priceBefore}
						onChange={handlePriceBefore}
						type="number"
						className="input-form d-block mt-3 px-3"
						placeholder="Price Before Discount"
					/>
					<input
						value={priceAfter}
						onChange={handlePriceAfter}
						type="number"
						className="input-form d-block mt-3 px-3"
						placeholder="Price After Discount"
					/>
					<input
						value={qty}
						onChange={handleQty}
						type="number"
						className="input-form d-block mt-3 px-3"
						placeholder="Available quantity"
					/>
					<select
						name="cat"
						value={catId}
						className="select input-form-area mt-3 px-2 "
						onChange={onSelectCategory}
					>
						<option value="0">Main Category</option>
						{category.data
							? category.data.map((item) => {
									return (
										<option key={item._id} value={item._id}>
											{item.name}
										</option>
									);
							  })
							: null}
					</select>

					<Multiselect
						className="mt-2 text-start"
						placeholder="Secondary Category"
						options={options}
						onSelect={onSelect}
						onRemove={onRemove}
						displayValue="name"
						style={{ color: "red" }}
					/>
					<select
						name="brand"
						value={brandId}
						id="brand"
						className="select input-form-area mt-3 px-2 "
						onChange={onSelectBrand}
					>
						<option value="0">Choose brand</option>
						{brand.data
							? brand.data.map((item) => {
									return (
										<option key={item._id} value={item._id}>
											{item.name}
										</option>
									);
							  })
							: null}
					</select>
					<div className="text-form mt-3 "> Availabe Colors</div>
					<div className="mt-1 d-flex">
						{colors.length >= 1
							? colors.map((color) => {
									return (
										<div
											onClick={() => handleRemoveColor(color)}
											className="color ms-2 border  mt-1"
											style={{ backgroundColor: color }}
										></div>
									);
							  })
							: null}

						<img
							onClick={handleShowColor}
							src={add}
							alt=""
							width="30px"
							height="35px"
							style={{ cursor: "pointer" }}
						/>
						{showColor ? (
							<CompactPicker onChangeComplete={handleChangeComplete} />
						) : null}
					</div>
				</Col>
			</Row>
			<Row>
				<Col sm="8" className="d-flex justify-content-end ">
					<button
						onClick={handleSubmit}
						className="btn-save d-inline mt-2 "
					>
						Save Changes
					</button>
				</Col>
			</Row>
			<ToastContainer />
		</div>
	);
};

export default AdminEditProducts;
