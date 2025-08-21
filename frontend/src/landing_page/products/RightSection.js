import React from "react";
function RightSection(
 { imageURL,
  productName,
  productDesription,
  productLink,}
) {
  return (
    <div className="container mt-5">
      <div className="row ">
        <div className="col-6 p-5 mt-5 ">
          <h1>{productName}</h1>
          <p className="fs-5" style={{width:"90%"}}>{productDesription}</p>
          <div>
            <a href={productLink} style={{ textDecoration: "none" }}>
              Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="col-6">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
