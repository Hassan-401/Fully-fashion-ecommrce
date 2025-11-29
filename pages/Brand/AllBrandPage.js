import React from "react";
import BrandContainer from "../../components/Brand/BrandContainer";
import Pagination from "../../components/Util/Pagination";
import AllBrandPageHook from "../../Hook/brand/all-brand-page-hook";

const AllBrandPage = () => {
	const [getPage, brand, loading, pageCount] = AllBrandPageHook();

	return (
		<div style={{ minHeight: "670px" }}>
			<BrandContainer data={brand.data} loading={loading} />
			{pageCount > 1 ? (
				<Pagination pageCount={pageCount} onPress={getPage} />
			) : null}
		</div>
	);
};

export default AllBrandPage;
