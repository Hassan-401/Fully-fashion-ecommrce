import useDeleteData from "../../Hooks/useDeleteData";
import useGetData from "../../Hooks/useGetData";
import { useInsertDataWithImage } from "../../Hooks/useInsertData";
import { useUpadatDataWithImage } from "../../Hooks/useUpadataData";
import {
	GET_ERROR,
	CREATE_PRODUCTS,
	GET_ALL_PRODUCTS,
	GET_ONE_PRODUCT,
	GET_PRODUCTS_LIKE,
	DELETE_PRODUCT,
	UPDATE_PRODUCT,
} from "../types";
export const creatProduct = (formData) => async (dispatch) => {
	try {
		const response = await useInsertDataWithImage(
			`/api/v1/products`,
			formData
		);
		dispatch({
			type: CREATE_PRODUCTS,
			payload: response,
			loading: true,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
export const getAllProducts = (limit) => async (dispatch) => {
	try {
		const response = await useGetData(`/api/v1/products?limit=${limit}`);
		dispatch({
			type: GET_ALL_PRODUCTS,
			payload: response,
			loading: true,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
// get products by query and search
export const getAllProductsSearch = (queryString) => async (dispatch) => {
	try {
		const response = await useGetData(`/api/v1/products?${queryString}`);
		dispatch({
			type: GET_ALL_PRODUCTS,
			payload: response,
			loading: true,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
export const getAllProductsPage = (page, limit) => async (dispatch) => {
	try {
		const response = await useGetData(
			`/api/v1/products?limit=${limit}&page=${page}`
		);
		dispatch({
			type: GET_ALL_PRODUCTS,
			payload: response,
			loading: true,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
export const getOneProduct = (id) => async (dispatch) => {
	try {
		const response = await useGetData(`/api/v1/products/${id}`);
		dispatch({
			type: GET_ONE_PRODUCT,
			payload: response,
			loading: true,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};

export const getProductsLike = (id) => async (dispatch) => {
	try {
		const response = await useGetData(`/api/v1/products/?category=${id}`);
		dispatch({
			type: GET_PRODUCTS_LIKE,
			payload: response,
			loading: true,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};

// to delete products
export const deleteProduct = (id) => async (dispatch) => {
	try {
		const response = await useDeleteData(`/api/v1/products/${id}`);
		dispatch({
			type: DELETE_PRODUCT,
			payload: response,
			loading: true,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
// to updata products
export const updateProduct = (id, formData) => async (dispatch) => {
	try {
		const response = await useUpadatDataWithImage(
			`/api/v1/products/${id}`,
			formData
		);
		dispatch({
			type: UPDATE_PRODUCT,
			payload: response,
			loading: true,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
