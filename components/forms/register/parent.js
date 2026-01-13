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
import { ArrowLeft } from "lucide-react";

import CompleteProfileForm from "../CompleteProfile";

const ParentForm = () => {
  const router = useRouter();

  const [showPhoneField, setShowPhoneField] = useState(true);
  const [showPhoneOtp, setShowPhoneOtp] = useState(false);
  const [showApiError, setShowApiError] = useState("");

  // Switch to complete profile form after OTP verification
  const [showProfileForm, setShowProfileForm] = useState(false);

  const [generateOTP, resultsGenerateOTP] = useGenerateOtpMutation();
  const [verifyOTP, resultsPostOTP] = useVerifyOtpMutation({
    fixedCacheKey: "loginDetails",
  });
  const [emailLogin, resultsEmailLogin] = useEmailLoginMutation({
    fixedCacheKey: "loginDetails",
  });

  // --- UPDATED USE EFFECT (Matches TeacherForm Logic) ---
  useEffect(() => {
    // 1. Generate OTP SUCCESS
    if (resultsGenerateOTP.isSuccess && showPhoneField) {
      if (resultsGenerateOTP.data?.error) {
        setShowApiError(resultsGenerateOTP.data.message);
      } else {
        setShowPhoneOtp(true);
        setShowApiError(""); // Clear any previous errors
      }
    }

    // 2. Generate OTP ERROR (Network/403/500)
    if (resultsGenerateOTP.isError && showPhoneField) {
      const errorMsg =
        resultsGenerateOTP.error?.data?.message || "Something went wrong";
      setShowApiError(errorMsg);
    }

    // 3. Verify OTP SUCCESS
    if (resultsPostOTP.data && showPhoneField) {
      if (resultsPostOTP.data.error) {
        setShowApiError(resultsPostOTP.data.message);
      } else {
        const isProfileComplete = resultsPostOTP.data.data.is_profile_complete;

        if (isProfileComplete) {
          router.replace("/dashboard");
        } else {
          setShowProfileForm(true);
        }
      }
    }

    // 4. Verify OTP ERROR
    if (resultsPostOTP.isError) {
      const errorMsg =
        resultsPostOTP.error?.data?.message || "Verification failed";
      setShowApiError(errorMsg);
    }

    // 5. Email Login SUCCESS
    if (resultsEmailLogin.data && !showPhoneField) {
      if (resultsEmailLogin.data.error) {
        setShowApiError(resultsEmailLogin.data.message);
      }
    }

    // 6. Email Login ERROR
    if (resultsEmailLogin.isError) {
      const errorMsg = resultsEmailLogin.error?.data?.message || "Login failed";
      setShowApiError(errorMsg);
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
            .email("Invalid email address")
            .required("Email is required")
        : "",

      password: !showPhoneField
        ? Yup.string().required("Password is required")
        : "",

      phone: showPhoneField
        ? Yup.string()
            .min(11, "Please enter 11 digit number")
            .max(11, "Please enter 11 digit number")
            .matches(
              /^((\+92)?(0092)?(92)?(0)?)(3)([0-9]{9})$/,
              "Invalid phone number"
            )
            .required("Phone is required")
        : "",

      otp:
        showPhoneField && resultsGenerateOTP.isSuccess
          ? Yup.string()
              .min(4, "Please enter the 4 digit OTP")
              .required("OTP is required")
          : "",
    }),

    onSubmit: (values) => {
      setShowApiError(""); // Clear errors on submit

      if (showPhoneField) {
        // Step 1: Generate OTP
        // Check if phone exists and OTP hasn't been shown OR generate was not successful yet
        if (values.phone && !showPhoneOtp) {
          generateOTP(values);
        }
        // Step 2: Verify OTP
        else if (values.otp) {
          const payload = {
            ...values,
            role: "parent", // ✅ REQUIRED BY BACKEND
          };

          verifyOTP(payload);
        }
      } else {
        // Email login
        if (values.email && values.password) {
          emailLogin(values);
        }
      }
    },
  });

  const toggleLoginOption = () => {
    setShowPhoneField(!showPhoneField);
    setShowApiError("");
    setShowPhoneOtp(false);
    formik.resetForm();
  };

  const handleOtpResend = () => {
    setShowApiError("");
    generateOTP(formik.values);
  };

  // Add new Function Start -->
  const handleGoBackToPhone = () => {
    setShowPhoneOtp(false);
    formik.setFieldValue("otp", "");
    // setShowApiEror("");

    // This resets the 'isSuccess' and 'data' flags for the generateOTP mutation
    resultsGenerateOTP.reset();
  };

  // end <--

  // Render Complete Profile Form after OTP verification
  if (showProfileForm) {
    return <CompleteProfileForm role="parent" />;
  }

  return (
    <div className="mx-auto w-full max-w-sm lg:w-96">
      <div className="text-left p-1">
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
          Let's get started 👌
        </h1>
        <p className="font-medium text-km-fontColorDark">
          Join our E-learning platform today and unlock over 5000+ courses and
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

          {/* ✅ Added onClose handler to dismiss the error */}
          {showApiError && (
            <ErrorDialog
              message={showApiError}
              onClose={() => setShowApiError("")}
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
            Start Learning today! 👍
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ParentForm;
