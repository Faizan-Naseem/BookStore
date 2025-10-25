import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };


  return (
    <div>
      <dialog
        id="my_modal_3"
        className="modal   dark:bg-slate-900 dark:text-white    "
      >
        <div className="modal-box dark:bg-slate-900 dark:text-white  relative  ">
          <form method="dialog" onSubmit={handleSubmit(onSubmit)}>
            {/* if there is a button in form, it will close the modal */}

            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 dark:bg-slate-900 dark:text-white"
              onClick={() => document.getElementById("my_modal_3")?.close()}
            >
              ✕
            </button>
            <div className="dark:bg-slate-900 dark:text-white ">
              <h3 className="font-bold text-lg">Login</h3>

              <div className="mt-3">
                <label htmlFor="Email">Email </label>
                <br />
                <input
                  className="rounded ml-1  mt-2 pl-2 border-1"
                  type="email"
                  placeholder="Enter your email"
                  {...register("email", { required: true })}
                />
                <br />
                {errors.email && (
                  <span className="text-red-600 text-sm ">
                    *This field is required
                  </span>
                )}
              </div>
              <br />
              <br />
              <div>
                <label htmlFor="Email">Password </label>
                <br />
                <input
                  className="rounded ml-1 mt-2 pl-2 border-1"
                  type="password"
                  placeholder="Enter your password"
                  {...register("password", { required: true })}
                />
                <br />
                {errors.password && (
                  <span className="text-red-600" text-sm>
                    *This field is required
                  </span>
                )}
              </div>

              <div className="flex justify-evenly mt-7 border-underline pb-4 ">
                <button
                  type="submit"
                  className="btn h-8 rounded-md bg-pink-500 text-white font-light"
                >
                  Login
                </button>
                <div className="pl-5">
                  <p>
                    Not registered sign up?{" "}
                    <span className="text-blue-500">
                      {" "}
                      <Link to="/signup">
                        <button className="cursor-pointer">Signup</button>
                      </Link>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}

export default Login;
