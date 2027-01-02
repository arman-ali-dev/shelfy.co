import ReviewCard, { ReviewCardSkeleton } from "./ReviewCard";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { IconButton } from "@mui/material";
import { Skeleton } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  clearReviews,
  fetchAverageRatingOfProduct,
  fetchReviewsByProduct,
} from "../../store/customer/reviewSlice";
import {
  clearProductDetails,
  fetchProductDetails,
} from "../../store/customer/productSlice";
import { useEffect } from "react";

const Review = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { reviews, loading } = useSelector((state) => state.review);
  const { productDetails, productLoading } = useSelector(
    (state) => state.product,
  );

  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

  reviews?.forEach((r) => {
    const star = Math.round(r.ratingValue);
    if (counts[star] !== undefined) counts[star]++;
  });

  const total = reviews?.length || 0;

  const ratingPercent = {};
  for (let star = 1; star <= 5; star++) {
    ratingPercent[star] = total ? Math.round((counts[star] / total) * 100) : 0;
  }

  useEffect(() => {
    if (id) {
      dispatch(fetchProductDetails(id));
      dispatch(fetchReviewsByProduct(id));
      dispatch(fetchAverageRatingOfProduct(id));
    }

    return () => {
      dispatch(clearProductDetails());
      dispatch(clearReviews());
    };
  }, [dispatch, id]);

  return loading || productLoading ? (
    <ProductReviewSkeleton />
  ) : reviews?.length === 0 ? (
    <p className="text-center text-bold text-xl mt-5">No reviews.</p>
  ) : (
    <div className="p-4 lg:px-14 pt-4 pb-10 ">
      <IconButton onClick={() => navigate(-1)} sx={{ color: "black" }}>
        <ArrowBackIcon />
      </IconButton>
      <div className="flex mt-4 flex-col md:flex-row lg:gap-8 gap-5">
        <section className="w-full  md:w-1/2 lg:w-[30%] space-y-2">
          <img
            className="rounded-sm w-full object-cover lg:h-137.5 h-75 object-top"
            src={productDetails?.variants[0].images[0]}
            alt=""
          />
          <div className="mt-5">
            <div>
              <p className="font-bold lg:text-xl text-md">
                {productDetails?.name}
              </p>
              <p className="lg:text-[16px] text-sm text-gray-600">
                {productDetails?.description?.length > 20
                  ? productDetails?.description.slice(0, 20) + "..."
                  : productDetails?.description}
              </p>
            </div>

            <div className="price flex items-center gap-3 lg:text-xl text-md mt-2 lg:mt-3">
              <span className="font-sans text-gray-800">
                ₹ {productDetails?.variants[0].sellingPrice}
              </span>
              <span className="thin-line-through text-gray-400">
                ₹ {productDetails?.variants[0].mrpPrice}
              </span>
              <span className="text-[#00927c] font-semibold">
                {Math.round(productDetails?.variants[0].discount)}%
              </span>
            </div>
          </div>
        </section>

        <section className="md:w-[70%] bg-gray-100 px-6 py-8 rounded-md">
          <div className="space-y-3">
            {reviews.map((r) => (
              <ReviewCard review={r} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const ProductReviewSkeleton = () => {
  return (
    <div className="p-4 lg:px-14 pt-4 pb-10">
      <Skeleton variant="circular" width={35} height={35} />

      <div className="flex mt-4 flex-col md:flex-row lg:gap-8 gap-5">
        <section className="w-full md:w-1/2 lg:w-[30%] space-y-2">
          <Skeleton
            variant="rectangular"
            className="w-full rounded-md"
            height={550}
          />

          <Skeleton variant="text" height={30} width="80%" />

          <Skeleton variant="text" height={22} width="95%" />
          <Skeleton variant="text" height={22} width="90%" />

          <div>
            <Skeleton variant="text" height={28} width="40%" />
            <Skeleton variant="text" height={20} width="30%" />
          </div>
        </section>

        <section className="md:w-[70%] bg-gray-100 px-6 py-8 rounded-md">
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <ReviewCardSkeleton />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
export default Review;
