import React from "react";
import CategoryContainer from "../../components/Category/CategoryContainer";
import Pagination from "../../components/Util/Pagination";

import AllCategoryPageHook from "../../Hook/category/all-category-page-hook";

const AllCategoryPage = () => {
	const [getPage, category, loading, pageCount] = AllCategoryPageHook();

	return (
		<div style={{ minHeight: "670px" }}>
			<CategoryContainer data={category.data} loading={loading} />
			{pageCount > 1 ? (
				<Pagination pageCount={pageCount} onPress={getPage} />
			) : null}
		</div>
	);
};

export default AllCategoryPage;
