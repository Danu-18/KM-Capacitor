import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
const LoginForm = () => {
  //formik logics

  const formik = useFormik({
    initialValues: {
      email: "",
      country: "Pakistan",
      term: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("invalid email address.")
        .required("Email is required."),
      term: Yup.array().required("Please agree to TOS"),
    }),

    onSubmit: (values) => {
      // Form submission handled
    },
  });

  return (
    <form className="bg-white flex rounded-lg " onSubmit={formik.handleSubmit}>
      <div className=" text-left p-10 ">
        <h1 className="text-black text-2xl pb-2">Let's get started👌</h1>
        <p className="text-gray-500 ">
          Join out E-learning platofmr today and unlock over 5000+ courses and
          digital assets ready to download
        </p>
        <div className="mt-6 text-gray-500">
          {/* input name */}
          <div className="pb-4">
            <label className="block text-sm pb-2" htmlFor="email">
              {formik.touched.email && formik.errors.email
                ? formik.errors.email
                : "Email"}
            </label>
            <input
              className="bg-white border-2 border-gray-500 p-2 rounded-md w-100 focus:border-teal-500 focus:ring-teal-500
											w-full"
              type="email"
              name="email"
              placeholde="Enter your Email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          {/* select country */}
          <div className="pb-4">
            <label className="block text-sm pb-2" htmlFor="country">
              {formik.touched.country && formik.errors.country
                ? formik.errors.country
                : "Country"}
            </label>
            <select
              name="country"
              className="bg-white border-2 border-gray-500 p-2 rounded-md w-100 focus:border-teal-500 focus:ring-teal-500  w-full"
              value={formik.values.country}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <option>Pakistan</option>
              <option>United States</option>
              <option>United Kingdom</option>
            </select>
          </div>
          {/* checkbox terms of service */}
          <div className="pb-4">
            <label className="block text-sm pb-2" htmlFor="terms">
              {formik.touched.term && formik.errors.term
                ? formik.errors.term
                : "Terms of Service"}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="term"
                value="checked"
                className="text-teal-500 focus:outline-none focus:ring"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <p>
                I agree to the Terms and Service athat my data will be taken and
                sold.
              </p>
            </div>
          </div>
          <button
            type="submit"
            className="bg-teal-500 text-sm text-white py-3 mt-6 rounded-lg w-full"
          >
            Start Learning today!👍
          </button>
        </div>
      </div>
    </form>
  );
};

export default LoginForm;
