import React from "react";
import Slider from "../../components/Home/Slider";
import HomeCategory from "../../components/Home/HomeCategory";
import CardProductsContainer from "../../components/Products/CardProductsContainer";
import DiscountSection from "../../components/Home/DiscountSection";
import BrandFeatured from "../../components/Brand/BrandFeatured";
import ViewHomeProductsHook from "../../Hook/products/view-home-products-hook";
const HomePage = () => {
	const [items] = ViewHomeProductsHook();
	return (
		<div className="font" style={{ minHeight: "670px" }}>
			<Slider />
			<HomeCategory />
			<CardProductsContainer products={items} title="Most Seller" btntitle="More" pathtext="/products"/>
			<DiscountSection />
			<CardProductsContainer products={items} title="Recent" btntitle="More" pathtext="/products"/>
			<BrandFeatured title="Brand Featured" btntitle="More"  pathtext="/allbrand"/>
		</div>
	);
};

export default HomePage;
