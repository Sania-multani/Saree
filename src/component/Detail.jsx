import React, { useState } from "react";

const ProductDetail = () => {
  const [mainImage, setMainImage] = useState("assets/images/saree2.jpg");

  const thumbnails = [
    "assets/images/saree2.jpg",
    "assets/images/saree3.jpg",
    "assets/images/saree4.jpg",
    "assets/images/sare49.jpg",
  ];

  return (
    <div className="container product-detail">
      <div className="row">
        {/* Left side (Images) */}
        <div className="col-lg-6 col-md-12">
          <div className="d-flex">
            {/* Thumbnail list */}
            <div className="thumbnail-list me-3">
              {thumbnails.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt="Saree Thumbnail"
                  className="thumbnail-img"
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>

            {/* Main Image */}
            <div className="main-image">
              <img src={mainImage} alt="Main Saree" className="img-fluid" />
            </div>
          </div>
        </div>

        {/* Right side (Product details) */}
        <div className="col-lg-6 col-md-12 product-info">
          <p className="breadcrumb">Home / Sarees /</p>
          <h2>Onion Pink Threadwork Tissue Saree</h2>

          <p className="price">
            <span className="old-price">₹ 4,490</span>
            <span className="new-price"> ₹ 3,592</span>
            <span className="discount">20% off</span>
          </p>
          <p className="reviews">⭐ 4.5 (8 reviews)</p>

          {/* Offers */}
          <div className="offers">
            <h6>AVAILABLE OFFERS</h6>
            <div className="offer-box">ADD 2 PRODUCTS GET 25% OFF</div>
            <div className="offer-box">ADD 3 OR MORE PRODUCTS GET 30% OFF</div>
          </div>

          {/* Size */}
          <div className="mt-3">
            <h6>SIZE</h6>
            <button className="size-btn">OneSize</button>
              <button className="size-btn ms-5">Add To Cart</button>
          </div>

          {/* Color */}
          <div className="mt-3">
            <h6>COLOR</h6>
            <img
              src="assets/images/saree3.jpg"
              alt="Color Option"
              className="color-option"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
