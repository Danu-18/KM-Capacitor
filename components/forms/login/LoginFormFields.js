import React from "react";
import { Button } from "../../UI/Button";
import { FormikTextField } from "../../FormikFields";
const LoginFormFields = ({
  formik,
  showOTPField,
  showPhoneField,
  toggleLoginOption,
  resendOtp,
}) => {
  let content = "";
  if (showPhoneField) {
    if (showOTPField) {
      content = (
        <>
          <FormikTextField
            formik={formik}
            formikError={formik.errors.otp}
            formikTouch={formik.touched.otp}
            placeholder="Enter OTP"
            name="otp"
            id="adasd"
            value={formik.values.otp}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            min={4}
            max={4}
            autoFocus={true}
          ></FormikTextField>
          <Button onClick={resendOtp}>Resent OTP</Button>
        </>
      );
    } else {
      content = (
        <FormikTextField
          formik={formik}
          formikError={formik.errors.phone}
          formikTouch={formik.touched.phone}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="Enter Phone Number"
          name="phone"
          type="tel"
          id="adasd"
          min={11}
          max={11}
          autoFocus={true}
          value={formik.values.phone}
        >
          <span
            className="text-km-green no-underline hover:underline cursor-pointer"
            onClick={toggleLoginOption}
          >
            Login with email
          </span>
        </FormikTextField>
      );
    }
  } else {
    content = (
      <FormikTextField
        formik={formik}
        formikError={formik.errors.email}
        formikTouch={formik.touched.email}
        placeholder="Email Address"
        name="email"
        id="email"
        autoFocus={true}
        value={formik.values.email}
      >
        <FormikTextField
          formik={formik}
          formikError={formik.errors.password}
          formikTouch={formik.touched.password}
          name="password"
          placeholder="Password"
          id="password"
          type="password"
          value={formik.values.password}
        ></FormikTextField>
        <span
          className="text-km-green no-underline hover:underline cursor-pointer"
          onClick={toggleLoginOption}
        >
          Login with phone
        </span>
      </FormikTextField>
    );
  }

  return content;
};

export default LoginFormFields;
