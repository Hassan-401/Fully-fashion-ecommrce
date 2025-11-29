import useGetData from "../../Hooks/useGetData";
import { useInsertDataWithImage } from "../../Hooks/useInsertData";
import {
	CREATE_BRAND,
	GET_ALL_BRAND,
	GET_ERROR,
	GET_ONE_BRAND,
} from "../types";
export const getAllBrand = (limit) => async (dispatch) => {
	try {
		const response = await useGetData(`/api/v1/brands?limit=${limit}`);
		dispatch({
			type: GET_ALL_BRAND,
			payload: response,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
export const getOneBrand = (id) => async (dispatch) => {
	try {
		const response = await useGetData(`/api/v1/brands/${id}`);
		dispatch({
			type: GET_ONE_BRAND,
			payload: response,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
export const getAllBrandPage = (page) => async (dispatch) => {
	try {
		const response = await useGetData(`/api/v1/brands?limit=3&page=${page}`);
		dispatch({
			type: GET_ALL_BRAND,
			payload: response,
		});
	} catch (e) {
		dispatch({
			type: GET_ERROR,
			payload: "Error" + e,
		});
	}
};
export const createBrand = (fromData) => async (dispatch) => {
	try {
		const response = await useInsertDataWithImage(`/api/v1/brands`, fromData);
		dispatch({
			type: CREATE_BRAND,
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
