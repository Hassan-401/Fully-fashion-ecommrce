import useGetData from "../../Hooks/useGetData";
import { useInsertDataWithImage } from "../../Hooks/useInsertData";
import {
	CREATE_CATEGORY,
	GET_ALL_CATEGORY,
	GET_ONE_CATEGORY,
	GET_ERROR,
} from "../types";
export const getAllCategory = (limit) => async (dispatch) => {
	try {
		const response = await useGetData(`/api/v1/categories?limit=${limit}`);
		dispatch({
			type: GET_ALL_CATEGORY,
			payload: response,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
export const getAllCategoryPage = (page) => async (dispatch) => {
	try {
		const response = await useGetData(
			`/api/v1/categories?limit=3&page=${page}`
		);
		dispatch({
			type: GET_ALL_CATEGORY,
			payload: response,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
export const getOneCategory = (id) => async (dispatch) => {
	try {
		const response = await useGetData(`/api/v1/categories/${id}`);
		dispatch({
			type: GET_ONE_CATEGORY,
			payload: response,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
export const createCategory = (fromData) => async (dispatch) => {
	try {
		const response = await useInsertDataWithImage(
			`/api/v1/categories`,
			fromData
		);
		dispatch({
			type: CREATE_CATEGORY,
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
