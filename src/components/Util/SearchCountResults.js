import React from "react";
import UnopDropdown from "unop-react-dropdown";
import sort from "../../images/sort.png";
const SearchCountResults = ({ title, onclick }) => {
	const handler = () => {};
	const hadnleClick = (sortType) => {
		localStorage.setItem("sortType", sortType);
		onclick();
	};

	return (
		<div className="d-flex justify-content-between pt-3 px-2">
			<div className="sub-tile">{title}</div>
			<div className="search-count-text d-flex ">
				<UnopDropdown
					onAppear={handler}
					onDisappearStart={handler}
					trigger={
						<p className="mx-1">
							<img
								width="20px"
								height="20px"
								className="ms-1"
								src={sort}
								alt=""
							/>
							Sort By
						</p>
					}
					delay={0}
					align="CENTER"
					hover
				>
					<div className="card-filter">
						<div
							onClick={() => {
								hadnleClick("");
							}}
							className="border-bottom card-filter-item"
						>
							With no order
						</div>

						<div
							onClick={() => {
								hadnleClick("Most Seller");
							}}
							className="border-bottom card-filter-item"
						>
							Most Seller
						</div>

						<div
							onClick={() => {
								hadnleClick("Highest rated");
							}}
							className="border-bottom card-filter-item"
						>
							Highest rated
						</div>

						<div
							onClick={() => {
								hadnleClick("lowest to highest");
							}}
							className="border-bottom card-filter-item"
						>
							lowest to highest
						</div>
						<div
							onClick={() => {
								hadnleClick("highest to lowest");
							}}
							className="card-filter-item"
						>
							highest to lowest
						</div>
					</div>
				</UnopDropdown>
			</div>
		</div>
	);
};

export default SearchCountResults;
