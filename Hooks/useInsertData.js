import baseUrl from "../Api/baseURL";

// to post photos to api
const useInsertDataWithImage = async (url, params) => {
	const config = {
		headers: { "Content-Type": "multipart/form-data" },
	};
	const res = await baseUrl.post(url, params, config);
	// console.log(res.status);

	return res;
};

// to post any data to api
const useInsertData = async (url, params) => {
	const res = await baseUrl.post(url, params);
	return res;
};

export { useInsertData, useInsertDataWithImage };
