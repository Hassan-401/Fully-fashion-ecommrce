import React from "react";
import "react-image-gallery/styles/css/image-gallery.css";
import ImageGallery from "react-image-gallery";
import mobile from "../../images/mobile.png";
import mobile1 from "../../images/mobile1.png";
import mobile2 from "../../images/mobile2.png";
import RightButton from "../Products/RigthButton";
import LeftButton from "../Products/LeftButton";
import { useParams } from "react-router-dom";
import ViewProductsDetailsHook from "../../Hook/products/view-products-details-hook";
const ProductGallery = () => {
	const { id } = useParams();
	const [item, images] = ViewProductsDetailsHook(id);

	return (
		<div className="product-gallary-card d-flex justfiy-content-center align-items-center pt-2">
			<ImageGallery
				items={images}
				showFullscreenButton={false}
				isRTL={true}
				showPlayButton={false}
				showThumbnails={false}
				renderRightNav={RightButton}
				renderLeftNav={LeftButton}
			/>
		</div>
	);
};

export default ProductGallery;
