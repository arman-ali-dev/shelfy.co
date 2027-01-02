import {
  Alert,
  Avatar,
  Box,
  CircularProgress,
  IconButton,
  Rating,
  Skeleton,
  Snackbar,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { deleteReview } from "../../store/customer/reviewSlice";
import { useState } from "react";

const ReviewCard = ({ review }) => {
  const { profile } = useSelector((state) => state.user);

  const { deletedId } = useSelector((state) => state.review);
  const dispatch = useDispatch();

  const [openSnack, setOpenSnack] = useState(false);
  const [snackMessage, setSnackMessage] = useState("");
  const [snackType, setSnackType] = useState("success");

  const handleDelete = async () => {
    try {
      await dispatch(deleteReview(review.id)).unwrap();
      setSnackType("success");
      setSnackMessage("Review deleted");
      setOpenSnack(true);
    } catch (err) {
      setSnackType("error");
      setSnackMessage(err);
      setOpenSnack(true);
    }
  };
  return (
    <>
      <div className="flex justify-between bg-[#FFFFFF] rounded-sm  p-5">
        <div className="flex justify-between w-full">
          <div className="flex gap-4">
            <div item xs={1}>
              <Box>
                <Avatar
                  src={review.profileImage}
                  className="text-white"
                  sx={{
                    width: { xs: 40, lg: 47 },
                    height: { xs: 40, lg: 47 },
                    bgcolor: "#000",
                  }}
                />
              </Box>
            </div>

            <div className="mt-1">
              <div className="space-y-1.5">
                <div>
                  <p className="font-semibold text-[14px] lg:text-[16px]">
                    {review.fullName}
                  </p>
                </div>

                <div>
                  <Rating
                    readOnly
                    name="size-small"
                    defaultValue={4.5}
                    size="small"
                  />
                  <p className="text-gray-500 text-[14px] lg:text-[15px]">
                    {review.comment}
                  </p>

                  <div className="mt-2 flex gap-2">
                    {review.images.map((elem) => (
                      <img
                        className="lg:w-16 w-10 cursor-pointer lg:h-14 h-10 rounded-sm object-cover object-top"
                        src={elem}
                        alt=""
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            {review.userId === profile?.id && (
              <IconButton
                onClick={handleDelete}
                disabled={deletedId === review.id}
                sx={{ color: "black" }}
                size="small"
              >
                {deletedId === review.id ? (
                  <CircularProgress color="black" size={12} />
                ) : (
                  <DeleteIcon sx={{ fontSize: 20 }} />
                )}
              </IconButton>
            )}
          </div>
        </div>
      </div>

      <Snackbar
        open={openSnack}
        autoHideDuration={3000}
        onClose={() => setOpenSnack(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setOpenSnack(false)}
          severity={snackType}
          sx={{ width: "100%", fontSize: "13px" }}
        >
          {snackMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export const ReviewCardSkeleton = () => {
  return (
    <>
      <div className="bg-white p-5 rounded-sm flex gap-4">
        <Skeleton variant="circular" width={45} height={45} />

        <div className="flex-1 space-y-2">
          <Skeleton variant="text" height={20} width="30%" />

          <Skeleton variant="rectangular" height={20} width="25%" />

          <Skeleton variant="text" height={18} width="90%" />
          <Skeleton variant="text" height={18} width="80%" />

          <div className="flex gap-2 mt-2">
            <Skeleton variant="rectangular" width={70} height={60} />
            <Skeleton variant="rectangular" width={70} height={60} />
          </div>
        </div>
      </div>
    </>
  );
};

export default ReviewCard;
