import { useEffect, useState } from "react";
import axios from "axios";
import Hero from "./Herosection/Hero";
import Background from "./Background/Background";
import Card from "./Products/Card";
import Choseus from "./WhyChooseUs/Choseus";
import Footer from "./Navbar/Footer/footer";
import "./Products/card.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const NextArrow = ({ onClick }) => (
  <div className="next-arrow" onClick={onClick}>
    <i className="fas fa-chevron-right arrow-icon"></i>
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div className="prev-arrow" onClick={onClick}>
    <i className="fas fa-chevron-left arrow-icon"></i>
  </div>
);

export default function Home() {
  const [products, setProducts] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/v1/products");
        if (res.data && res.data.data && res.data.data.products.length > 0) {
          setProducts(res.data.data.products);
          console.log("Products response:", res.data.data.products);
        } else {
          setErrorMessage("No products found.");
        }
      } catch (err) {
        setErrorMessage(
          err.response?.data?.message ||
            "Failed to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <>
      <Hero />
      <Background />

      <div
        className="product_cards"
        style={{
          padding: "0 30px 0 0",
          marginTop: "50px",
          marginBottom: "40px",
          position: "relative",
        }}
      >
        {loading ? (
          <p>Loading products...</p>
        ) : errorMessage ? (
          <p style={{ color: "red", textAlign: "center" }}>{errorMessage}</p>
        ) : (
          <Slider {...settings}>
            {products.map((item) => (
              <Card key={item._id} products={item} />
            ))}
          </Slider>
        )}
      </div>

      <Choseus />
      <Footer />
    </>
  );
}
