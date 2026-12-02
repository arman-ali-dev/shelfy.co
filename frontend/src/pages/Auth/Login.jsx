import { yupResolver } from "@hookform/resolvers/yup";
import { Button, CircularProgress, TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginSchema } from "../../validations/authSchema";
import { loginThunk } from "../../store/authSlice";
import { useForm } from "react-hook-form";

const inputPropsSX = {
  sx: {
    "& .MuiInputBase-input": {
      fontSize: { xs: "13px", md: "16px" },
      "&::placeholder": {
        fontSize: { xs: "13px", md: "16px" },
        color: "#888",
        opacity: 1,
      },
    },
  },
};

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      await dispatch(loginThunk(data)).unwrap();
      navigate("/");
    } catch (err) {
      setError("root", { message: err });
    }
  };

  return (
    <>
      <div className="flex justify-center h-[90vh] items-center">
        <div className="py-8  md:w-112.5 w-full rounded-md shadow-lg">
          <div className="py-3">
            <form onSubmit={handleSubmit(onSubmit)} className="px-5 pt-10">
              <h1 className="text-center font-bold lg:text-3xl text-xl pb-6">
                Login
              </h1>
              <div className="lg:space-y-5 space-y-3">
                <div>
                  <input
                    {...register("email")}
                    type="text"
                    id="email"
                    placeholder="Email"
                    aria-invalid={!errors.email}
                    className={`${errors.email ? "border-red-500" : "border-[#B7B7B7]"} outline-0 w-full  border text-[16px] pr-4 pl-4 py-3 rounded-md`}
                  />

                  {errors.email && (
                    <p className="text-red-500 text-[12px] mt-1 ml-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    {...register("password")}
                    type="text"
                    id="password"
                    placeholder="Password"
                    aria-invalid={!errors.password}
                    className={`${errors.password ? "border-red-500" : "border-[#B7B7B7]"} outline-0 w-full  border text-[16px] pr-4 pl-4 py-3 rounded-md`}
                  />

                  {errors.password && (
                    <p className="text-red-500 text-[12px] mt-1 ml-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {errors.root && (
                  <p
                    role="alert"
                    className="text-red-500 text-[13px] mt-4 text-center"
                  >
                    {errors.root.message}
                  </p>
                )}

                <div className="space-y-3">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    fullWidth
                    sx={{
                      height: "50px",
                      textTransform: "capitalize",
                      backgroundColor: "#000",
                      border: "1px solid #000",
                      color: "#fff",
                      paddingX: "30px",
                      fontSize: "16px",
                      borderRadius: "7px",
                      position: "relative",
                      "&:hover": {
                        backgroundColor: "#111",
                      },
                    }}
                  >
                    {isSubmitting && (
                      <CircularProgress size={15} sx={{ color: "#fff" }} />
                    )}

                    {!isSubmitting && (
                      <span className="font-medium">Sign In</span>
                    )}
                  </Button>
                </div>
                <div className="flex items-center gap-1 justify-center mt-3">
                  <p className="lg:text-[16px] text-[13px]">
                    Don't Have Account ?
                  </p>
                  <Link
                    to="/register"
                    size="small"
                    className="text-black font-medium cursor-pointer lg:text-[16px] text-[13px]"
                  >
                    Create Account
                  </Link>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
