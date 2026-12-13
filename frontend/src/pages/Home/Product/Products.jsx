import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import ProductCard, { ProductSkeletonCard } from "./ProductCard";

import "swiper/css";
import "swiper/css/navigation";

const Products = ({ products, loading }) => {
  const firstRow = products?.slice(0, 6);
  const secondRow = products?.slice(6);

  return (
    <>
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={10}
        slidesPerView={1}
        navigation
        autoplay={{ delay: 3000 }}
        breakpoints={{
          0: { slidesPerView: 1.6 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3.5, spaceBetween: 30 },
        }}
      >
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <SwiperSlide key={i}>
                <ProductSkeletonCard />
              </SwiperSlide>
            ))
          : firstRow?.map((p) => (
              <SwiperSlide key={p.id}>
                <ProductCard product={p} />
              </SwiperSlide>
            ))}
      </Swiper>
      <div className="mt-10"></div>
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={10}
        slidesPerView={1}
        navigation
        autoplay={{ delay: 3700 }}
        breakpoints={{
          0: { slidesPerView: 1.6 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3.5, spaceBetween: 30 },
        }}
      >
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <SwiperSlide key={i}>
                <ProductSkeletonCard />
              </SwiperSlide>
            ))
          : secondRow?.map((p) => (
              <SwiperSlide key={p.id}>
                <ProductCard product={p} />
              </SwiperSlide>
            ))}
      </Swiper>
    </>
  );
};

export default Products;
