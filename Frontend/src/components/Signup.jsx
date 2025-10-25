import React from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";
function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <>
      <div className="dark:text-white dark:bg-slate-900   min-h-screen flex items-center justify-center  bg-blue-50   ">
        <div className=" relative flex flex-col max-w-md mx-auto my-40 p-5 rounded-md shadow-md  bg-white dark:text-white dark:bg-slate-900">
          <form method="dialog" onSubmit={handleSubmit(onSubmit)}>
            {/* if there is a button in form, it will close the modal */}
            <Link to="/">
              <button
                className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                onClick={() => document.getElementById("my_modal_3")?.close()}
              >
                ✕
              </button>
            </Link>

            <div>
              <h3 className="font-bold text-lg">signup</h3>

              <div className="mt-3">
                <label htmlFor="Email">Name </label>
                <br />
                <input
                  className="rounded ml-1  mt-2 pl-2 border-1"
                  type="text"
                  placeholder="Enter your fullname"
                  {...register("name", { required: true })}
                />
                <br />
                {errors.name && (
                  <span className="text-red-600 text-sm ">
                    *This field is required
                  </span>
                )}
              </div>
              <div className="mt-4">
                <label htmlFor="Email">Email </label>
                <br />
                <input
                  className="rounded ml-1  mt-2 pl-2 border-1"
                  type="email"
                  placeholder="Enter your email"
                />
                <br />
                {errors.email && (
                  <span className="text-red-600 text-sm ">
                    *This field is required
                  </span>
                )}
              </div>
              <br />
              <div className=" ">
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
                <div>
                  <button
                    className="btn h-8 rounded-md bg-pink-500 text-white font-light"
                    type="submit"
                  >
                    Signup
                  </button>
                </div>

                <div className="pl-5">
                  have an account Login?{" "}
                  <span className="text-blue-500 ">
                    {" "}
                    <button
                      className="cursor-pointer"
                      onClick={() =>
                        document.getElementById("my_modal_3").showModal()
                      }
                    >
                      login
                    </button>
                  </span>
                  <Login />
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Signup;
