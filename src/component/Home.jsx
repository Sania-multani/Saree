import React from "react";
import { FaUser, FaSearch, FaShoppingBag, FaHeart, FaShoppingCart, FaShareAlt } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";




  const collections = [
    {
      img: "assets/images/sare21.jpg",
      title: "GIOIA NEW PICKS",
      desc: "Sed non mauris vitae erat consequat auctor eu in elit. Classaptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos ...",
      link: "#",
    },
    {
      img: "assets/images/sare22.jpg",
      title: "SUMMER LOOK",
      desc: "Sed non mauris vitae erat consequat auctor eu in elit. Classaptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos ...",
      link: "#",
    },
    {
      img: "assets/images/sare20.jpg",
      title: "MONDAY – FRIDAY",
      desc: "Sed non mauris vitae erat consequat auctor eu in elit. Classaptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos ...",
      link: "#",
    },
  ];



const Home = () => {

    const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };


   const variants = {
    hiddenLeft: { opacity: 0, x: -100 },
    hiddenRight: { opacity: 0, x: 100 },
    hiddenBottom: { opacity: 0, y: 100 },
    hiddenTop: { opacity: 0, y: -100 },
    visible: { opacity: 1, x: 0, y: 0 },
  };


    return (

        <>

<div className="container-fluid   cstm-sec-hero">
  <div className="row g-0 ">
    {/* Image column */}
    <div className="col-lg-6 col-md-12 mb-3">
      <img
        src="assets/images/saree4.jpg"
        className="img-fluid w-100  object-fit-cover custom-img-banner"
        alt="Saree"
      />
    </div>

    {/* Video column */}
    <div className="col-lg-6 col-md-12   mt-0  pt-0">
      <video
        className="w-100  object-fit-cover  video-fixed mt-0  pt-0"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="assets/images/sare10.mp4" type="video/mp4" />
      </video>
    </div>
  </div>
</div>




            {/* <div className="container mt-5                                                                             ">
                <div className="row g-2">
                    <div className="col-lg-8 col-sm-12 col-md-12">
                        <img src="assets/images/sare44.jpg" className="img-fluid"></img>
                    </div>
                    <div className="col-lg-4 col-sm-12 col-md-12">
                        <img src="assets/images/sare13.jpg"  className="img-fluid"></img>
                    </div>
                </div>
            </div> */}



             <div className="container mt-5">
      <div className="row g-2">
        {/* Left big image */}
        <div className="col-lg-8 col-sm-12 col-md-12">
          <motion.img
            src="assets/images/sare44.jpg"
            className="img-fluid rounded shadow"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>

        {/* Right small image */}
        <div className="col-lg-4 col-sm-12 col-md-12">
          <motion.img
            src="assets/images/sare13.jpg"
            className="img-fluid rounded shadow"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          />
        </div>
      </div>
    </div>

            <div className="container-fluid  mt-5  mb-5">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={20}
                    slidesPerView={4}
                    navigation
                    // pagination={{ clickable: true }}
                    autoplay={{ delay: 2000 }}
                    loop={true}
                      breakpoints={{
      320: { slidesPerView: 1 },   // Mobile portrait
      480: { slidesPerView: 1.5 }, // Small mobiles
      640: { slidesPerView: 2 },   // Tablets portrait
      768: { slidesPerView: 2.5 }, // Tablets landscape
      1024: { slidesPerView: 3 },  // Small laptops
      1200: { slidesPerView: 4 },  // Desktops
    }}
                >

                    <div className="row">
                        <div className="col-lg-3">

                            <SwiperSlide>
                                <img src="assets/images/sare21.jpg" className="img-fluid"></img>
                                <div className=" cstm-prdt-sec-two mt-3 text-center">
                                    <p>Banarsi</p>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <img src="assets/images/sare15.jpg" className="img-fluid"></img>
                                <div className=" cstm-prdt-sec-two mt-3 text-center">
                                    <p>Utsav Waves</p>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide>
                                <img src="assets/images/sare17.jpg" className="img-fluid"></img>
                                <div className=" cstm-prdt-sec-two mt-3 text-center">
                                    <p>Silk</p>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <img src="assets/images/sare21.jpg" className="img-fluid"></img>
                                <div className=" cstm-prdt-sec-two mt-3 text-center">
                                    <p>Cotton</p>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <img src="assets/images/sare19.jpg" className="img-fluid"></img>
                                <div className=" cstm-prdt-sec-two mt-3 text-center">
                                    <p>Banarsi</p>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <img src="assets/images/sare20.jpg" className="img-fluid"></img>
                                <div className=" cstm-prdt-sec-two mt-3 text-center">
                                    <p>Silk</p>
                                </div>
                            </SwiperSlide>
                        </div>
                    </div>

                </Swiper>
            </div>


            <div className="img-parlx-sec">
                <div className="cstm-parlx-img-text">
                    {/* <p>New Collection</p>
                    <p>For New Season</p> */}
                </div>
            </div>


            {/* <div className="container mt-5 mb-3">
                <div className="row">
                    <div className="col-lg-4">
                        <img src="assets/images/sare29.jpg" className="img-fluid"></img>
                        <p className="cstm-body-text">Banarasi</p>
                    </div>
                    <div className="col-lg-4">
                        <img src="assets/images/sare27.jpg" className="img-fluid"></img>
                        <p className="cstm-body-text">Pure Silk</p>
                    </div>

                    <div className="col-lg-4">
                        <img src="assets/images/sare28.jpg" className="img-fluid"></img>
                        <p className="cstm-body-text">Pure Cotton</p>
                    </div>
                </div>
            </div> */}




         <div className="container mt-5 mb-3">
      <div className="row text-center">
        {/* Category 1 */}
        <div className="col-lg-4 col-md-6 mb-4">
          <motion.div
            className="category-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            variants={cardVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
          >
            <img src="assets/images/sare29.jpg" className="img-fluid rounded shadow" alt="Banarasi Saree" />
            <p className="cstm-body-text mt-2">Banarasi</p>
          </motion.div>
        </div>

        {/* Category 2 */}
        <div className="col-lg-4 col-md-6 mb-4">
          <motion.div
            className="category-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            variants={cardVariants}
            transition={{ duration: 0.10, ease: "easeOut", delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <img src="assets/images/sare27.jpg" className="img-fluid rounded shadow" alt="Pure Silk Saree" />
            <p className="cstm-body-text mt-2">Pure Silk</p>
          </motion.div>
        </div>

        {/* Category 3 */}
        <div className="col-lg-4 col-md-6 mb-4">
          <motion.div
            className="category-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once:false }}
            variants={cardVariants}
            transition={{ duration: 0.10, ease: "easeOut", delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <img src="assets/images/sare28.jpg" className="img-fluid rounded shadow" alt="Pure Cotton Saree" />
            <p className="cstm-body-text mt-2">Pure Cotton</p>
          </motion.div>
        </div>
      </div>
    </div>
          
          <div  className="container-fluid ">
            <div className="cstm-secnd-parlx-sec">

            </div>
           </div>

            {/* <div className="container mt-5">
                <div className="row">

                    <div className="col-lg-3 ">
                        <div className="product-card-home">
                            <div className="product-img">
                               <NavLink   to="/detail"><img src="assets/images/sare37.jpg" className="img-fluid" alt="product" /></NavLink> 
                                  <span className="badge discount">20% OFF</span>
                                <div className="product-icons">
                                    <FaSearch />
                                    <FaShoppingCart />
                                    <FaHeart />
                                    <FaShareAlt />
                                </div>
                            </div>
                             <div className=" cstm-prdt-sec">
                            <p className="cstm-sare-a"> Cotton Saree</p>
                            <p>Sheath Dress with Jacket</p>
                            <p className="cstm-rs-a">Rs.4000</p>
                        </div>
                        </div>
                    </div>

                    <div className="col-lg-3 ">
                        <div className="product-card-home">
                            <div className="product-img">
                                <img src="assets/images/sare31.jpg" className="img-fluid" alt="product" />
                                  <span className="badge discount">20% OFF</span>
                                <div className="product-icons">
                                    <FaSearch />
                                    <FaShoppingCart />
                                    <FaHeart />
                                    <FaShareAlt />
                                </div>
                            </div>
                             <div className=" cstm-prdt-sec">
                            <p className="cstm-sare-a">Noor Banarasi</p>
                            <p>Sheath Dress with Jacket</p>
                            <p className="cstm-rs-a">Rs.4000</p>
                        </div>
                        </div>
                    </div>


                    <div className="col-lg-3 ">
                        <div className="product-card-home">
                            <div className="product-img">
                                <img src="assets/images/sare32.jpg" className="img-fluid" alt="product" />
                                  <span className="badge discount">20% OFF</span>
                                <div className="product-icons">
                                    <FaSearch />
                                    <FaShoppingCart />
                                    <FaHeart />
                                    <FaShareAlt />
                                </div>
                            </div>
                             <div className=" cstm-prdt-sec">
                            <p className="cstm-sare-a">chandni Banarsi</p>
                            <p>Sheath Dress with Jacket</p>
                            <p  className="cstm-rs-a">Rs.4000</p>
                        </div>
                        </div>
                    </div>

                    <div className="col-lg-3 ">
                        <div className="product-card-home">
                            <div className="product-img">
                                <img src="assets/images/sare33.jpg" className="img-fluid" alt="product" />
                                  <span className="badge discount">20% OFF</span>
                                <div className="product-icons">
                                    <FaSearch />
                                    <FaShoppingCart />
                                    <FaHeart />
                                    <FaShareAlt />
                                </div>
                            </div>
                             <div className=" cstm-prdt-sec">
                            <p className="cstm-sare-a">Silk</p>
                            <p>Sheath Dress with Jacket</p>
                            <p  className="cstm-rs-a">Rs.4000</p>
                        </div>
                        </div>
                    </div>

                </div>

            </div> */}


               <div className="container mt-5">
      <div className="row g-4">
        {/* Card 1 (from left) */}
        <div className="col-lg-3 col-md-6 col-sm-12">
          <motion.div
            className="product-card-home"
            initial="hiddenLeft"
            whileInView="visible"
            viewport={{ once: false }}
            variants={variants}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="product-img">
              <NavLink to="/detail">
                <img
                  src="assets/images/sare37.jpg"
                  className="img-fluid"
                  alt="product"
                />
              </NavLink>
              <span className="badge discount">20% OFF</span>
              <div className="product-icons">
                <FaSearch />
                <FaShoppingCart />
                <FaHeart />
                <FaShareAlt />
              </div>
            </div>
            <div className="cstm-prdt-sec">
              <p className="cstm-sare-a">Cotton Saree</p>
              <p>Sheath Dress with Jacket</p>
              <p className="cstm-rs-a">Rs.4000</p>
            </div>
          </motion.div>
        </div>

        {/* Card 2 (from right) */}
        <div className="col-lg-3 col-md-6 col-sm-12">
          <motion.div
            className="product-card-home"
            initial="hiddenRight"
            whileInView="visible"
            viewport={{ once:false }}
            variants={variants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="product-img">
              <img
                src="assets/images/sare31.jpg"
                className="img-fluid"
                alt="product"
              />
              <span className="badge discount">20% OFF</span>
              <div className="product-icons">
                <FaSearch />
                <FaShoppingCart />
                <FaHeart />
                <FaShareAlt />
              </div>
            </div>
            <div className="cstm-prdt-sec">
              <p className="cstm-sare-a">Noor Banarasi</p>
              <p>Sheath Dress with Jacket</p>
              <p className="cstm-rs-a">Rs.4000</p>
            </div>
          </motion.div>
        </div>

        {/* Card 3 (from bottom) */}
        <div className="col-lg-3 col-md-6 col-sm-12">
          <motion.div
            className="product-card-home"
            initial="hiddenBottom"
            whileInView="visible"
            viewport={{ once: false }}
            variants={variants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >
            <div className="product-img">
              <img
                src="assets/images/sare32.jpg"
                className="img-fluid"
                alt="product"
              />
              <span className="badge discount">20% OFF</span>
              <div className="product-icons">
                <FaSearch />
                <FaShoppingCart />
                <FaHeart />
                <FaShareAlt />
              </div>
            </div>
            <div className="cstm-prdt-sec">
              <p className="cstm-sare-a">Chandni Banarasi</p>
              <p>Sheath Dress with Jacket</p>
              <p className="cstm-rs-a">Rs.4000</p>
            </div>
          </motion.div>
        </div>

        {/* Card 4 (from top) */}
        <div className="col-lg-3 col-md-6 col-sm-12">
          <motion.div
            className="product-card-home"
            initial="hiddenTop"
            whileInView="visible"
            viewport={{ once:false}}
            variants={variants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          >
            <div className="product-img">
              <img
                src="assets/images/sare33.jpg"
                className="img-fluid"
                alt="product"
              />
              <span className="badge discount">20% OFF</span>
              <div className="product-icons">
                <FaSearch />
                <FaShoppingCart />
                <FaHeart />
                <FaShareAlt />
              </div>
            </div>
            <div className="cstm-prdt-sec">
              <p className="cstm-sare-a">Silk</p>
              <p>Sheath Dress with Jacket</p>
              <p className="cstm-rs-a">Rs.4000</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>



     <div className="container mt-5">
      <div className="row g-4">
        {/* Card 1 (from left) */}
        <div className="col-lg-3 col-md-6 col-sm-12">
          <motion.div
            className="product-card-home"
            initial="hiddenLeft"
            whileInView="visible"
            viewport={{ once: false }}
            variants={variants}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="product-img">
              <NavLink to="/detail">
                <img
                  src="assets/images/sare37.jpg"
                  className="img-fluid"
                  alt="product"
                />
              </NavLink>
              <span className="badge discount">20% OFF</span>
              <div className="product-icons">
                <FaSearch />
                <FaShoppingCart />
                <FaHeart />
                <FaShareAlt />
              </div>
            </div>
            <div className="cstm-prdt-sec">
              <p className="cstm-sare-a">Cotton Saree</p>
              <p>Sheath Dress with Jacket</p>
              <p className="cstm-rs-a">Rs.4000</p>
            </div>
          </motion.div>
        </div>

        {/* Card 2 (from right) */}
        <div className="col-lg-3 col-md-6 col-sm-12">
          <motion.div
            className="product-card-home"
            initial="hiddenRight"
            whileInView="visible"
            viewport={{ once:false }}
            variants={variants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="product-img">
              <img
                src="assets/images/sare31.jpg"
                className="img-fluid"
                alt="product"
              />
              <span className="badge discount">20% OFF</span>
              <div className="product-icons">
                <FaSearch />
                <FaShoppingCart />
                <FaHeart />
                <FaShareAlt />
              </div>
            </div>
            <div className="cstm-prdt-sec">
              <p className="cstm-sare-a">Noor Banarasi</p>
              <p>Sheath Dress with Jacket</p>
              <p className="cstm-rs-a">Rs.4000</p>
            </div>
          </motion.div>
        </div>

        {/* Card 3 (from bottom) */}
        <div className="col-lg-3 col-md-6 col-sm-12">
          <motion.div
            className="product-card-home"
            initial="hiddenBottom"
            whileInView="visible"
            viewport={{ once: false }}
            variants={variants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >
            <div className="product-img">
              <img
                src="assets/images/sare32.jpg"
                className="img-fluid"
                alt="product"
              />
              <span className="badge discount">20% OFF</span>
              <div className="product-icons">
                <FaSearch />
                <FaShoppingCart />
                <FaHeart />
                <FaShareAlt />
              </div>
            </div>
            <div className="cstm-prdt-sec">
              <p className="cstm-sare-a">Chandni Banarasi</p>
              <p>Sheath Dress with Jacket</p>
              <p className="cstm-rs-a">Rs.4000</p>
            </div>
          </motion.div>
        </div>

        {/* Card 4 (from top) */}
        <div className="col-lg-3 col-md-6 col-sm-12">
          <motion.div
            className="product-card-home"
            initial="hiddenTop"
            whileInView="visible"
            viewport={{ once:false}}
            variants={variants}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          >
            <div className="product-img">
              <img
                src="assets/images/sare33.jpg"
                className="img-fluid"
                alt="product"
              />
              <span className="badge discount">20% OFF</span>
              <div className="product-icons">
                <FaSearch />
                <FaShoppingCart />
                <FaHeart />
                <FaShareAlt />
              </div>
            </div>
            <div className="cstm-prdt-sec">
              <p className="cstm-sare-a">Silk</p>
              <p>Sheath Dress with Jacket</p>
              <p className="cstm-rs-a">Rs.4000</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>


         <section className="custom-testimonials-section py-5 mt-5">
        <div className="container">
          <h2 className="custom-section-title text-center mb-4">
            What Our Customers Say
          </h2>
          <div className="row g-4">
            {/* Testimonial 1 */}
            <div className="col-md-4">
              <div className="custom-testimonial-card p-4 shadow rounded bg-white h-100">
                <p className="custom-testimonial-text">
                  "The vegetables were super fresh and delivered right on time.
                  Loved the packaging and quality!  The vegetables were super fresh and delivered right on time.
                  Loved the packaging and quality!"
                </p>
                <div className="custom-testimonial-rating text-warning mb-2">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="far fa-star"></i>
                </div>
                <h6 className="mb-0"> Priya Sharma</h6>
                <small className="text-muted">Delhi</small>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="col-md-4">
              <div className="custom-testimonial-card p-4 shadow rounded bg-white h-100">
                <p className="custom-testimonial-text">
                  "Amazing service! I always get my groceries faster than
                  expected. Highly recommend this website. The vegetables were super fresh and delivered right on time.
                  Loved the packaging and quality!"
                </p>
                <div className="custom-testimonial-rating text-warning mb-2">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <h6 className="mb-0"> Rohit Verma</h6>
                <small className="text-muted">Mumbai</small>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="col-md-4">
              <div className="custom-testimonial-card p-4 shadow rounded bg-white h-100">
                <p className="custom-testimonial-text">
                  "Great offers during festivals! Saved money and got everything
                  I needed for my family in one place. The vegetables were super fresh and delivered right on time.
                  Loved the packaging and quality!"
                </p>
                <div className="custom-testimonial-rating text-warning mb-2">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star-half-alt"></i>
                  <i className="far fa-star"></i>
                </div>
                <h6 className="mb-0"> Anjali Gupta</h6>
                <small className="text-muted">Bangalore</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div >
        <p  className="custom-section-blog">Blog</p>
      </div>

       <div className="collection-section container">
      <div className="row">
        {collections.map((item, index) => (
          <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={index}>
            <div className="collection-card">
              <img src={item.img} alt={item.title} className="img-fluid" />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <a href={item.link} className="look-link">
                GET THE LOOK
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>



  
          
        </>
    );
};

export default Home;
