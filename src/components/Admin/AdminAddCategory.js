import React, { useEffect, useState } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AddCategoryHook from "../../Hook/category/add-category-hook";
const AdminAddCategory = () => {
	const [
		img,
		name,
		loading,
		isPress,
		onImageChange,
		handleSubmit,
		onChangeName,
	] = AddCategoryHook();

	return (
		<div>
			<Row className="justify-content-start ">
				<div className="admin-content-text pb-4 d-flex">
					Add New Category
				</div>
				<Col sm="8">
					<div className="text-form pb-2 ">Category Image</div>

					<div>
						<label htmlFor="upload-photo">
							<img
								src={img}
								alt="fzx"
								height="100px"
								width="120px"
								style={{ cursor: "pointer" }}
							/>
						</label>
						<input
							type="file"
							name="photo"
							onChange={onImageChange}
							id="upload-photo"
						/>
					</div>
					<input
						onChange={onChangeName}
						value={name}
						type="text"
						className="input-form d-block mt-3 px-3"
						placeholder="Category Name"
					/>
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
			{isPress ? (
				loading ? (
					<Spinner animation="border" variant="primary" />
				) : (
					<h4>Done</h4>
				)
			) : null}
			<ToastContainer />
		</div>
	);
};

export default AdminAddCategory;

/*

	1- create store
	2- Reducer
	3- provider
	4- useDispatch,useSelector
*/
