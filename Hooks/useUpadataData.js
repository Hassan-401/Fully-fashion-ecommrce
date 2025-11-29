import baseUrl from "../Api/baseURL";

// to post photos to api
const useUpadatDataWithImage = async (url, params) => {
	const config = {
		headers: { "Content-Type": "multipart/form-data" },
	};
	const res = await baseUrl.put(url, params, config);
	// console.log(res.status);

	return res;
};

// to post any data to api
const useUpdatetData = async (url, params) => {
	const res = await baseUrl.put(url, params);
	return res;
};

export { useUpadatDataWithImage, useUpdatetData };
