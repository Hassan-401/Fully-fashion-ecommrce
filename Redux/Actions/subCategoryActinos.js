import useGetData from "../../Hooks/useGetData";
import { useInsertData } from "../../Hooks/useInsertData";
import { CREATE_SUB_CATEGORY, GET_ERROR, GET_SUB_CATEGORY } from "../types";
export const createSubCategory = (params) => async (dispatch) => {
	try {
		const response = await useInsertData(`/api/v1/subcategories`, params);
		dispatch({
			type: CREATE_SUB_CATEGORY,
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

export const getOneCategory = (id) => async (dispatch) => {
	try {
		const response = await useGetData(
			`/api/v1/categories/${id}/subcategories`
		);

		dispatch({
			type: GET_SUB_CATEGORY,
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
