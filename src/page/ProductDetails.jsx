import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({ images: [] });
  const [loading, setLoading] = useState(true);
  const getMovieDetail = async (id) => {
    const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
    return res.json();
  };
  useEffect(() => {
    const fetchDetail = async () => {
      const data = await getMovieDetail(id);
      setProduct(data);
      setLoading(false);
    };
    fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border"></div>
        <p>Loading movie details...</p>
      </div>
    );
  }

  return (
    <>
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="container">
          <div className="row align-items-center mb-3">
            <div className="col-auto">
              <button
                className="btn btn-secondary"
                onClick={() => navigate(-1)}
              >
                Back
              </button>
            </div>
            <div className="col">
              <h3 className="mb-0">Product Detail</h3>
            </div>
          </div>

          <div className="row align-content-center text-center">
            {product.images?.map((imgUrl, index) => (
              <img
                key={index}
                src={imgUrl}
                alt={`product-${index}`}
                style={{ width: "200px", marginRight: "10px" }}
              />
            ))}

            <div className="col-md-8">
              <h2>{product.title}</h2>
              <p className="text-muted">
                {product.slug} • {product.price}
              </p>
              <p>{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default ProductDetails;
