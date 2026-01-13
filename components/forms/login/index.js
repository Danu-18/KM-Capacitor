import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/router";
import { ArrowLeft } from "lucide-react";

import { useLoginMutation } from "../../../redux/apis/authApi";
import ErrorDialog from "../../UI/Dialogs/Error";
import { Button } from "../../UI/Button";
import CompleteProfile from "../CompleteProfile";
import { debugApiCall } from "../../../src/utils/debug-api";
import DebugNetwork from "../../DebugNetwork";
import SimpleLoginTest from "../../SimpleLoginTest";

const LoginForm = () => {
  const router = useRouter();

  const [identifierType, setIdentifierType] = useState("");
  const [step, setStep] = useState(1); // 1 = Identify, 2 = OTP / Password
  const [showApiError, setShowApiError] = useState("");
  const [showProfile, setShowProfile] = useState(false);

  const [login, loginResult] = useLoginMutation({
    fixedCacheKey: "loginDetails",
  });

  // ----------------------------
  // Detect Identifier Type
  // ----------------------------
  const detectIdentifierType = (value) => {
    const input = value.trim();
    const normalized = input.replace(/[\s\-\(\)]/g, "");

    // 1. Agar sirf numbers hain
    const isNumeric = /^\d+$/.test(normalized);

    // 2. Pakistani Phone Check (Starts with 03 and exactly 11 digits)
    if (/^03\d{9}$/.test(normalized)) {
      return "phone";
    }

    // 3. Invalid Number Check (Agar numbers hain magar 03 se start nahi ho raha ya length galat hai)
    if (isNumeric) {
      return "invalid_phone";
    }

    // 4. Username Check (Min 3 characters, can be alphanumeric)
    if (/^[a-zA-Z0-9._]{3,30}$/.test(input)) {
      return "username";
    }

    return "";
  };

  // ----------------------------
  // Formik
  // ----------------------------
  const formik = useFormik({
    initialValues: {
      identifier: "",
      otp: "",
      password: "",
    },
    validationSchema: Yup.object({
      identifier: Yup.string().required("Required"),
      otp: Yup.string().when([], {
        is: () => identifierType === "phone" && step === 2,
        then: (schema) =>
          schema.required("OTP is required").min(4, "Min 4 digits"),
      }),
      password: Yup.string().when([], {
        is: () => identifierType === "username" && step === 2,
        then: (schema) => schema.required("Password is required"),
      }),
    }),

    onSubmit: (values) => {
      const type = detectIdentifierType(values.identifier);

      // Agar user ne galat number dala (jaise 5000...)
      if (type === "invalid_phone") {
        setShowApiError(
          "Invalid number. Please enter a valid Pakistani number (e.g., 03XXXXXXXXX)"
        );
        return;
      }

      if (!type) {
        setShowApiError("Invalid phone or username");
        return;
      }

      setIdentifierType(type);

      // ----------------------------
      // STEP 1
      // ----------------------------
      if (step === 1) {
        // 📱 PHONE → call API to send OTP
        if (type === "phone") {
          login({ identifier: values.identifier });
          return;
        }

        // 👤 USERNAME → show password field directly
        if (type === "username") {
          setStep(2);
          setShowApiError("");
          return;
        }
      }

      // ----------------------------
      // STEP 2 → FINAL LOGIN
      // ----------------------------
      const loginData = {
        identifier: values.identifier,
        otp: type === "phone" ? values.otp : undefined,
        password: type === "username" ? values.password : undefined,
      };
      
      // Debug the API call
      console.log('=== LOGIN DEBUG ===');
      debugApiCall(loginData).catch(err => {
        console.error('Debug API call failed:', err);
      });
      
      login(loginData);
    },
  });

  // ----------------------------
  // Handle API Response
  // ----------------------------
  useEffect(() => {
    if (!loginResult.data && !loginResult.error) return;

    if (loginResult.error) {
      setShowApiError(
        loginResult.error.data?.message || "Something went wrong"
      );
      return;
    }

    const res = loginResult.data;
    // console.log(res, "loginReult Data");
    const userType = res.data?.usertype;

    if (step === 1 && identifierType === "phone") {
      if (userType === "student") {
        loginResult.message;
        return;
      }

      if (
        (userType === "teacher" || userType === "parent") &&
        res.message === "OTP Sent"
      ) {
        setStep(2);
        setShowApiError("");
        return;
      }

      setShowApiError("User not allowed to login");
      return;
    }

    const token = res.data?.token || res.data?.access_token || res.token;

    // Some auth responses include profile completion info
    const isProfileComplete =
      res.data?.data?.is_profile_complete ?? res.data?.is_profile_complete;
    console.log(isProfileComplete, "iscomplete");

    if (token) {
      // If student and profile is NOT complete, send to complete-profile flow
      if (isProfileComplete === false) {
        // router.replace("/complete-profile");
        setShowProfile(true);
        return;
      }

      // Otherwise go to dashboard
      router.replace("/dashboard");
    }
  }, [loginResult.data, loginResult.error, step, identifierType, router]);

  // Show CompleteProfile form if profile needs to be completed
  if (showProfile) {
    return <CompleteProfile role={loginResult.data?.data?.usertype} />;
  }

  return (
    <div className="mx-auto w-full max-w-sm lg:w-96 p-6 bg-[#00000055] rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.35)]">
      <button
        type="button"
        onClick={() => router.push("/")}
        className="p-2 bg-white/10 rounded-full mb-4 hover:bg-white/20 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 text-white" />
      </button>

      <h1 className="text-2xl font-bold text-white mb-2">Login</h1>
      <p className="text-gray-400 mb-6">
        {step === 1
          ? "Enter phone number or username"
          : `Enter your ${identifierType === "phone" ? "OTP" : "password"}`}
      </p>

      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <input
          name="identifier"
          placeholder="03xxxxxxxxx or username"
          value={formik.values.identifier}
          onChange={(e) => {
            formik.handleChange(e);
            if (showApiError) setShowApiError(""); // Type karte waqt error hat jaye
          }}
          disabled={step === 2}
          className={`w-full p-3 rounded text-black outline-none transition-all ${
            step === 2
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-white focus:ring-2 focus:ring-blue-500"
          }`}
        />

        {step === 2 && (
          <div>
            <input
              name={identifierType === "phone" ? "otp" : "password"}
              type={identifierType === "phone" ? "text" : "password"}
              placeholder={
                identifierType === "phone"
                  ? "Enter 4-digit OTP"
                  : "Enter password"
              }
              autoFocus
              value={
                identifierType === "phone"
                  ? formik.values.otp
                  : formik.values.password
              }
              onChange={formik.handleChange}
              className="w-full p-3 rounded bg-white text-black border-2 border-blue-500 outline-none"
            />
          </div>
        )}

        {showApiError && <ErrorDialog message={showApiError} />}

        <Button
          type="submit"
          loader={loginResult.isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-white font-semibold rounded transition-all"
        >
          {step === 1 ? "Check User" : "Login"}
        </Button>
      </form>
      <DebugNetwork />
      <SimpleLoginTest />
    </div>
  );
};

export default LoginForm;