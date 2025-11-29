import React from "react";
import { Container, Row, Spinner } from "react-bootstrap";
import BrandCart from "./BrandCart";
import SubTitle from "../Util/SubTitle";
import BrandFeaturedHook from "../../Hook/brand/brand-featured-hook";
const BrandFeatured = ({ title, btntitle, pathtext }) => {
	const [brand, loading] = BrandFeaturedHook();

	return (
		<Container>
			<SubTitle title={title} btntitle={btntitle} pathtext={pathtext} />
			<Row className="my-1 d-flex justify-content-between">
				{loading === false ? (
					brand.data.length !== 0 ? (
						brand.data.slice(0, 5).map((item, index) => {
							return <BrandCart img={item.image} key={index} />;
						})
					) : (
						<h4>No Brands</h4>
					)
				) : (
					<Spinner animation="border" variant="primary" />
				)}
			</Row>
		</Container>
	);
};

export default BrandFeatured;
