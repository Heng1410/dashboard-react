import { useEffect, useState } from "react";
import "./App.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Badge, Slider, Carousel, Switch, Button } from "antd";

function App() {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  const handleViewDetails = async (id) => {
    // const data = await getMovieDetail(id);
    // console.log("data details", data);
    navigate(`/product/${id}`);
  };
  const handleAddToCart = (product) => {
    console.log("product", product);
    setCart([...cart, product]);
  };
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const getProducts = async () => {
    const res = await fetch("https://api.escuelajs.co/api/v1/products");
    return res.json();
  };
  const fetchProducts = async () => {
    const products = await getProducts();
    setProduct(products);
    setLoading(false);
  };
  useEffect(() => {
    fetchProducts();
  }, []);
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
      <div className="row">
        {product.map((u, index) => (
          <div
            // to={`/product/${u.id}`}
            key={`${u.id}-${index}`}
            className="col-6 col-md-4 col-lg-4 mb-4"
            // onClick={() => handleViewDetails(u.id)}
            //  style={{ cursor: "pointer" }}
          >
            <div className="card">
              <div className="d-flex ">
                <div style={{ width: "100%", height: "200px" }}>
                  <Carousel autoplay autoplaySpeed={1000}>
                    {u.images.map((imgUrl, index) => (
                      <div key={index}>
                        <img
                          src={imgUrl}
                          alt={`product-${index}`}
                          style={{
                            width: "100%",
                            height: "200px",
                            objectFit: "cover",
                            cursor: "pointer",
                          }}
                          onClick={() => handleViewDetails(u.id)}
                        />
                      </div>
                    ))}
                  </Carousel>
                </div>

                <Badge
                  size="default"
                  offset={[-20, -10]}
                  color="red"
                  count={`$ ${u.price}`}
                />
              </div>

              <div className="card-body">
                <h5 className="card-title">{u.title}</h5>
                <p className="card-text">{u.description}</p>
                <Switch
                  loading={false}
                  checkedChildren="Active"
                  unCheckedChildren="Inactive"
                  defaultChecked
                />
                <Slider defaultValue={30} />
              </div>

              <Button
                style={{ cursor: "pointer" }}
                onClick={() => handleAddToCart(u)}
              >
                Add to cart
              </Button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
