import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/router";

import {
  useGenerateOtpMutation,
  useVerifyOtpMutation,
  useEmailLoginMutation,
} from "../../../redux/apis/authApi";

import LoginFormFields from "../login/LoginFormFields";
import ErrorDialog from "../../UI/Dialogs/Error";
import { Button } from "../../UI/Button";
import CompleteProfileForm from "../CompleteProfile";
import { ArrowLeft } from "lucide-react";

const TeacherForm = () => {
  const router = useRouter();
  const [showPhoneField, setShowPhoneField] = useState(true);
  const [showPhoneOtp, setshowPhoneOtp] = useState(false);
  const [showApiEror, setShowApiEror] = useState("");
  const [showProfileForm, setShowProfileForm] = useState(false);

  const [generateOTP, resultsGenerateOTP] = useGenerateOtpMutation();
  const [verifyOTP, resultsPostOTP] = useVerifyOtpMutation({
    fixedCacheKey: "loginDetails",
  });
  const [emailLogin, resultsEmailLogin] = useEmailLoginMutation({
    fixedCacheKey: "loginDetails",
  });

  // --- UPDATED USE EFFECT ---
  useEffect(() => {
    // 1. Handle Generate OTP SUCCESS
    if (resultsGenerateOTP.isSuccess && showPhoneField) {
      if (resultsGenerateOTP.data?.error) {
        setShowApiEror(resultsGenerateOTP.data.message);
      } else {
        setshowPhoneOtp(true);
        setShowApiEror(""); // Clear errors if success
      }
    }

    // 2. Handle Generate OTP ERROR (403, 400, 500, etc.)
    if (resultsGenerateOTP.isError && showPhoneField) {
      // RTK Query stores the backend error response in error.data
      const errorMsg =
        resultsGenerateOTP.error?.data?.message || "Something went wrong";
      setShowApiEror(errorMsg);
    }

    // 3. Handle Verify OTP
    if (resultsPostOTP.data && showPhoneField) {
      if (resultsPostOTP.data.error) {
        setShowApiEror(resultsPostOTP.data.message);
      } else {
        const isProfileComplete = resultsPostOTP.data.data.is_profile_complete;
        if (isProfileComplete) {
          router.replace("/dashboard");
        } else {
          setShowProfileForm(true);
        }
      }
    }
    // Handle Verify OTP Errors (Network/Server errors)
    if (resultsPostOTP.isError) {
      const errorMsg =
        resultsPostOTP.error?.data?.message || "Verification failed";
      setShowApiEror(errorMsg);
    }

    // 4. Handle Email Login
    if (resultsEmailLogin.data && !showPhoneField) {
      resultsEmailLogin.data.error
        ? setShowApiEror(resultsEmailLogin.data.message)
        : "";
    }
    if (resultsEmailLogin.isError) {
      const errorMsg = resultsEmailLogin.error?.data?.message || "Login failed";
      setShowApiEror(errorMsg);
    }
  }, [
    resultsGenerateOTP.isSuccess,
    resultsGenerateOTP.isError,
    resultsGenerateOTP.data,
    resultsGenerateOTP.error,
    resultsPostOTP.data,
    resultsPostOTP.isError,
    resultsPostOTP.error,
    resultsEmailLogin.data,
    resultsEmailLogin.isError,
    resultsEmailLogin.error,
    showPhoneField,
    router,
  ]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      email: "",
      password: "",
      phone: "",
      otp: "",
    },
    validationSchema: Yup.object({
      email: !showPhoneField
        ? Yup.string()
            .email("invalid email address.")
            .required("Email is required.")
        : "",
      password: !showPhoneField
        ? Yup.string().required("please enter your password")
        : "",
      phone: showPhoneField
        ? Yup.string()
            .min(11, "Please enter 11 digit number")
            .max(11, "Please enter 11 digit number")
            .matches(
              /^((\+92)?(0092)?(92)?(0)?)(3)([0-9]{9})$/,
              "invalid Phone Number."
            )
            .required("Phone is required.")
        : "",
      otp:
        showPhoneField && resultsGenerateOTP.isSuccess
          ? Yup.string()
              .min(4, "Please Enter the 4 digit OTP")
              .required("OTP is required.")
          : "",
    }),

    onSubmit: (values, actions) => {
      setShowApiEror(""); // Clear previous errors on submit

      if (showPhoneField) {
        // If OTP hasn't been sent yet (or failed previously), try generating again
        if (values.phone && !showPhoneOtp) {
          generateOTP({ phone: values.phone });
        } else if (values.otp) {
          // Verify OTP
          const payload = {
            ...values,
            role: "teacher",
          };
          verifyOTP(payload);
        }
      } else {
        if (values.email && values.password) {
          emailLogin(values);
        }
      }
    },
  });

  const toggleLoginOption = () => {
    setShowPhoneField(!showPhoneField);
    setShowApiEror("");
    formik.resetForm();
    setshowPhoneOtp(false); // Reset OTP field visibility on toggle
  };

  const handleOtpResend = () => {
    setShowApiEror("");
    generateOTP({ phone: formik.values.phone });
  };

  // Add new Function Start -->
  const handleGoBackToPhone = () => {
    setshowPhoneOtp(false);
    formik.setFieldValue("otp", "");
    setShowApiEror("");

    // This resets the 'isSuccess' and 'data' flags for the generateOTP mutation
    resultsGenerateOTP.reset();
  };

  // end <--

  if (showProfileForm) {
    return <CompleteProfileForm role="teacher" />;
  }

  return (
    <div className="mx-auto w-full max-w-sm lg:w-96">
      <div className=" text-left p-1 ">
        {/* Add Code Start */}
        {/* Positioned at the top of the form fields when OTP is visible */}
        {showPhoneOtp && showPhoneField && (
          <div className="flex justify-start mb-2">
            <button
              type="button"
              onClick={handleGoBackToPhone}
              className="p-2 bg-white/10 rounded-full mb-4 hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-white" />
              {/* Edit {formik.values.phone} */}
            </button>
          </div>
        )}
        {/* Add Code End */}
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-km-fontColorDark">
          Let's get started👌
        </h1>
        <p className="font-medium text-km-fontColorDark ">
          Join out E-learning platofmr today and unlock over 5000+ courses and
          digital assets ready to download
        </p>
      </div>
      <div className="mt-6 text-km-fontColorDark text-center">
        <form onSubmit={formik.handleSubmit}>
          <LoginFormFields
            formik={formik}
            showOTPField={showPhoneOtp}
            showPhoneField={showPhoneField}
            toggleLoginOption={toggleLoginOption}
            resendOtp={handleOtpResend}
          />

          {/* Ensure the error dialog closes when clicked */}
          {showApiEror && (
            <ErrorDialog
              message={showApiEror}
              onClose={() => setShowApiEror("")}
            />
          )}

          <Button
            type="submit"
            className="bg-km-green text-sm text-white py-3 mt-6 rounded-lg w-full"
            disabled={
              resultsGenerateOTP.isLoading ||
              resultsPostOTP.isLoading ||
              resultsEmailLogin.isLoading
            }
            loader={
              resultsGenerateOTP.isLoading ||
              resultsPostOTP.isLoading ||
              resultsEmailLogin.isLoading
            }
          >
            Start Learning today!👍
          </Button>
        </form>
      </div>
    </div>
  );
};

export default TeacherForm;
