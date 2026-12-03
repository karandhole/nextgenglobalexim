
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Send,
  Leaf,
  CheckCircle2,
} from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "./FruitVegetableSlider.css";

const products = [
  { id: 1, name: "Alphonso Mangoes", category: "Premium Indian Mangoes", image: "images/products/p7.jpg" },
  { id: 2, name: "Fresh Pineapple", category: "Fresh Tropical Fruits", image: "images/products/p2.jpg" },
  { id: 3, name: "Fresh Bitter Gourd", category: "Fresh Vegetables", image: "images/products/p3.jpg" },
  { id: 4, name: "Fresh Lady's Finger (Okra)", category: "Fresh Vegetables", image: "images/products/p4.jpg" },
  { id: 5, name: "Fresh Onion", category: "Fresh Vegetables", image: "images/products/p5.jpg" },
  { id: 6, name: "Fresh Oranges", category: "Fresh Citrus Fruits", image: "images/products/p6.jpg" },
  { id: 7, name: "Fresh Pomegranate", category: "Fresh Fruits", image: "images/products/p1.jpg" },
  { id: 8, name: "Fresh Garlic", category: "Fresh Vegetables", image: "images/products/p8.jpg" },
  { id: 9, name: "Fresh Carrot", category: "Fresh Vegetables", image: "images/products/p9.jpg" },
];

const FruitVegetableSlider = () => {
  const swiperRef = useRef(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("General Enquiry");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const openEnquiry = (product = "General Enquiry") => {
    setSelectedProduct(product);
    setIsSubmitted(false);
    setIsModalOpen(true);
  };

  const closeEnquiry = () => {
    setIsModalOpen(false);
    setIsSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect your backend or email service here.
    setIsSubmitted(true);
  };

  return (
    <>
      <section className="fruit-slider-section">
        <div className="fruit-slider-container">

          {/* SECTION HEADING */}
          <div className="fruit-slider-heading">
            <div className="fruit-slider-heading-content">

              <span className="fruit-slider-eyebrow">
                <span className="fruit-eyebrow-line"></span>
                <Leaf size={14} />
                FRESH FROM INDIA
              </span>

              <h2>
                Fruits & Vegetables
                <span> We Export</span>
              </h2>

              <p>
                Discover our range of fresh, carefully selected fruits
                and vegetables, sourced to meet the expectations of
                international markets.
              </p>
            </div>

            <div className="fruit-heading-actions">
              <div className="fruit-slider-navigation">

                <button
                  type="button"
                  aria-label="Previous products"
                  onClick={() => swiperRef.current?.slidePrev()}
                >
                  <ArrowLeft size={19} />
                </button>

                <button
                  type="button"
                  aria-label="Next products"
                  onClick={() => swiperRef.current?.slideNext()}
                >
                  <ArrowRight size={19} />
                </button>

              </div>
            </div>
          </div>

          {/* PRODUCT SLIDER */}
          <Swiper
            modules={[Pagination, Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            slidesPerView={4}
            slidesPerGroup={1}
            spaceBetween={22}
            loop={true}
            speed={800}
            watchOverflow={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              el: ".fruit-slider-pagination",
            }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 15 },
              560: { slidesPerView: 2, spaceBetween: 18 },
              850: { slidesPerView: 3, spaceBetween: 20 },
              1150: { slidesPerView: 4, spaceBetween: 22 },
            }}
            className="fruit-swiper"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>

                <div className="fruit-product-card">

                  {/* PRODUCT IMAGE */}
                  <div className="fruit-product-image">

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />

                    <span className="fruit-product-number">
                      {String(product.id).padStart(2, "0")}
                    </span>

                    <div className="fruit-product-image-overlay">
                      <span>Premium Export Quality</span>
                    </div>

                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="fruit-product-info">

                    <span className="fruit-product-category">
                      {product.category}
                    </span>

                    {/* TITLE LEFT + BUTTON RIGHT */}
                    <div className="fruit-product-title-row">

                      <h3>{product.name}</h3>

                      <button
                        type="button"
                        className="fruit-card-enquiry"
                        onClick={() => openEnquiry(product.name)}
                      >
                        Enquire
                        <ArrowUpRight size={14} />
                      </button>

                    </div>

                    <span className="fruit-product-line"></span>

                  </div>

                </div>

              </SwiperSlide>
            ))}
          </Swiper>

          <div className="fruit-slider-pagination"></div>

          {/* FOOTER */}
          <div className="fruit-slider-footer">
            <span></span>

            <p>
              Carefully sourced. Quality checked. Globally delivered.
            </p>

            <span></span>
          </div>

        </div>
      </section>

      {/* ENQUIRY POPUP */}
      {isModalOpen && (
        <div
          className="fruit-modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeEnquiry();
          }}
        >
          <div
            className="fruit-enquiry-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fruit-enquiry-label"
          >

            {/* MODAL HEADER */}
            <div className="fruit-modal-header">

              <div className="fruit-modal-brand">
                <div className="fruit-modal-icon">
                  <Leaf size={20} />
                </div>

                <span id="fruit-enquiry-label">
                  PRODUCT ENQUIRY
                </span>
              </div>

              <button
                type="button"
                className="fruit-modal-close"
                onClick={closeEnquiry}
                aria-label="Close"
              >
                <X size={20} />
              </button>

            </div>

            {/* SUCCESS MESSAGE */}
            {isSubmitted ? (

              <div className="fruit-modal-success">

                <div className="fruit-success-icon">
                  <CheckCircle2 size={40} />
                </div>

                <h3>Thank You!</h3>

                <p>
                  Your enquiry has been received successfully.
                </p>

                <button
                  type="button"
                  className="fruit-success-btn"
                  onClick={closeEnquiry}
                >
                  Close <ArrowRight size={16} />
                </button>

              </div>

            ) : (

              /* ENQUIRY FORM */
              <form
                className="fruit-enquiry-form"
                onSubmit={handleSubmit}
              >

                <div className="fruit-form-row">

                  <div className="fruit-form-group">
                    <label>
                      Full Name <span>*</span>
                    </label>

                    <input
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="fruit-form-group">
                    <label>Company Name</label>

                    <input
                      name="company"
                      type="text"
                      placeholder="Company name"
                    />
                  </div>

                </div>

                <div className="fruit-form-row">

                  <div className="fruit-form-group">
                    <label>
                      Email Address <span>*</span>
                    </label>

                    <input
                      name="email"
                      type="email"
                      placeholder="Email address"
                      required
                    />
                  </div>

                  <div className="fruit-form-group">
                    <label>
                      Phone / WhatsApp <span>*</span>
                    </label>

                    <input
                      name="phone"
                      type="tel"
                      placeholder="Phone number"
                      required
                    />
                  </div>

                </div>

                <div className="fruit-form-row">

                  <div className="fruit-form-group">
                    <label>
                      Country <span>*</span>
                    </label>

                    <input
                      name="country"
                      type="text"
                      placeholder="Destination country"
                      required
                    />
                  </div>

                  <div className="fruit-form-group">
                    <label>Product</label>

                    <select
                      name="product"
                      value={selectedProduct}
                      onChange={(e) =>
                        setSelectedProduct(e.target.value)
                      }
                    >
                      <option value="General Enquiry">
                        Select Product
                      </option>

                      {products.map((product) => (
                        <option
                          key={product.id}
                          value={product.name}
                        >
                          {product.name}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>

                <div className="fruit-form-group">
                  <label>Message</label>

                  <textarea
                    name="message"
                    rows="3"
                    placeholder="Your enquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="fruit-form-submit"
                >
                  Submit Enquiry
                  <Send size={16} />
                </button>

              </form>
            )}

          </div>
        </div>
      )}
    </>
  );
};

export default FruitVegetableSlider;
