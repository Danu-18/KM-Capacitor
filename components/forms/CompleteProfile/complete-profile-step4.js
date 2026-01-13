import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { FormikTextField } from "../../FormikFields";
import { Button } from "../../UI/Button";
import { useFormik } from "formik";
import { ArrowLeft } from "lucide-react";
// Import API hooks
import { useGetPlatformMetaQuery } from "../../../redux/apis/platformApi";
import {
  useRegisterChildMutation,
  useVerifyChildUsernameMutation,
} from "../../../redux/apis/parentApi";
import CompleteProfileStep3 from "./complete-profile-step3";

// --- Icons ---
const EyeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const EyeSlashIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
    />
  </svg>
);

const ComplleteProfileStep4 = () => {
  const router = useRouter();

  // ✅ UPDATED: Added Validation Logic here
  const formik = useFormik({
    initialValues: {
      first_name: "",
      last_name: "",
      username: "",
      password: "",
      confirmPassword: "",
      grade: "",
      gender: "",
    },
    // This function runs on every change and submit
    validate: (values) => {
      const errors = {};

      if (!values.first_name) errors.first_name = "First name is required";
      if (!values.last_name) errors.last_name = "Last name is required";
      if (!values.username) errors.username = "Username is required";
      if (!values.grade) errors.grade = "Grade is required";
      if (!values.gender) errors.gender = "Gender is required";

      // Password Validation
      if (!values.password) {
        errors.password = "Password is required";
      } else if (values.password.length < 6) {
        errors.password = "Password must be at least 6 characters";
      }

      // Confirm Password Logic
      if (!values.confirmPassword) {
        errors.confirmPassword = "Please confirm your password";
      } else if (
        values.password &&
        values.confirmPassword !== values.password
      ) {
        errors.confirmPassword = "Passwords do not match";
      }

      return errors;
    },
    onSubmit: () => {},
  });

  // --- Queries & Mutations ---
  const { data: apiResponse, isLoading: isMetaLoading } =
    useGetPlatformMetaQuery();
  const [registerChild, { isLoading: isRegistering, error: registerError }] =
    useRegisterChildMutation();

  // ✅ API Hook for Checking Username
  const [verifyUsername] = useVerifyChildUsernameMutation();

  // --- Local State ---
  const [grades, setGrades] = useState([]);
  const [genders, setGenders] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  // ✅ Live Check States
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);
  const [isUsernameAvailable, setIsUsernameAvailable] = useState(false); // New state to control Green Tick

  // ✅ Password Visibility States
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [backPage, setBackPage] = useState(false);

  // Load Meta Data
  useEffect(() => {
    if (apiResponse?.data) {
      setGrades(apiResponse.data.grades || []);
      setGenders(apiResponse.data.genders || {});
    }
  }, [apiResponse]);

  // ============================================================
  // ✅ LIVE USERNAME CHECKER (Debounced)
  // ============================================================
  useEffect(() => {
    if (!formik?.values?.username) return;
    const currentUsername = formik.values.username;

    // 1. Reset state whenever user types
    setIsUsernameAvailable(false); // Hide green tick immediately

    // 2. Don't check if empty or too short
    if (!currentUsername || currentUsername.length < 3) {
      setIsCheckingUsername(false);
      return;
    }

    // 3. Start Spinner
    setIsCheckingUsername(true);

    // 4. Debounce (Wait 500ms)
    const timer = setTimeout(async () => {
      try {
        console.log("⚡ Checking Username:", currentUsername);

        // Call API
        const result = await verifyUsername({
          username: currentUsername,
        }).unwrap();
        console.log("API Result:", result);

        // 5. Handle Result
        if (result?.available === false) {
          // ❌ TAKEN
          formik.setFieldError("username", "This username is already taken.");
          setIsUsernameAvailable(false);
        } else {
          // ✅ AVAILABLE
          // Clear previous "taken" errors
          if (formik.errors.username?.includes("taken")) {
            formik.setFieldError("username", undefined);
          }
          setIsUsernameAvailable(true); // Show Green Tick
        }
      } catch (err) {
        // 6. Handle Errors
        console.log("Check Failed:", err);
        const errorMsg =
          err?.data?.message || "This username is already taken.";
        formik.setFieldError("username", errorMsg);
        setIsUsernameAvailable(false);
      } finally {
        setIsCheckingUsername(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [formik?.values?.username]);

  // --- Submit Handler ---
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");

    // Block submit if checking or if username is invalid
    if (isCheckingUsername || formik.errors.username) return;

    // This triggers the 'validate' function defined in useFormik above
    const errors = await formik.validateForm();

    formik.setTouched({
      first_name: true,
      last_name: true,
      username: true,
      password: true,
      confirmPassword: true,
      grade: true,
      gender: true,
    });

    if (Object.keys(errors).length > 0) return;

    const payload = {
      first_name: formik.values.first_name,
      last_name: formik.values.last_name,
      username: formik.values.username,
      password: formik.values.password,
      grade_id: formik.values.grade,
      gender: formik.values.gender,
    };

    try {
      const response = await registerChild(payload).unwrap();
      console.log("Registration Success:", response);

      setSuccessMsg("Child Account Registered Successfully!");

      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    } catch (err) {
      console.error("Registration Failed:", err);
      const serverMessage = err?.data?.message || "";
      if (
        serverMessage.toLowerCase().includes("username") ||
        serverMessage.toLowerCase().includes("taken")
      ) {
        formik.setFieldError("username", serverMessage);
        setIsUsernameAvailable(false); // Force hide tick
      }
    }
  };

  // Shared Styles
  const getSelectStyle = (fieldName) =>
    `w-full rounded-lg border px-3 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-teal-500 sm:text-sm transition-all ${
      formik.touched?.[fieldName] && formik.errors?.[fieldName]
        ? "border-red-500 ring-red-500 focus:border-red-500"
        : "border-gray-300 focus:border-teal-500"
    } ${
      isMetaLoading
        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
        : "bg-white"
    }`;

  if (backPage) {
    return <CompleteProfileStep3 onAddChild={() => setBackPage(false)} />;
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* ✅ UPDATED BACK BUTTON: Yahan router.push use karein */}
      <button
        type="button"
        // onClick={() => router.push("/complete-profile-step3")} // Aapka Step 3 ka sahi path yahan likhein
        onClick={() => setBackPage(true)}
        className="p-2 bg-white/10 rounded-full mb-4 hover:bg-white/20 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 text-white" />
      </button>
      <div className="text-left mb-6">
        <h1 className="text-xl font-semibold text-white">
          Some information about your child
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Please fill out all the fields. This information is required.
        </p>
      </div>

      <form
        onSubmit={handleFormSubmit}
        className="space-y-4"
        autoComplete="off"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <FormikTextField
              formik={formik}
              formikError={formik.errors.first_name}
              formikTouch={formik.touched.first_name}
              placeholder="First Name"
              label="First Name"
              name="first_name"
              id="first_name"
              value={formik.values.first_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          <div className="flex-1">
            <FormikTextField
              formik={formik}
              formikError={formik.errors.last_name}
              formikTouch={formik.touched.last_name}
              placeholder="Last Name"
              label="Last Name"
              name="last_name"
              id="last_name"
              value={formik.values.last_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
        </div>

        {/* ✅ USERNAME FIELD with Live Icons */}
        <div className="relative w-full">
          <FormikTextField
            formik={formik}
            formikError={formik.errors.username}
            formikTouch={formik.touched.username}
            placeholder="Enter Your Username"
            label="Username"
            name="username"
            id="username"
            value={formik.values.username}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            autoComplete="off"
          />

          {/* --- ICONS CONTAINER --- */}
          <div className="absolute right-3 top-[42px] transform -translate-y-1/2 flex items-center pointer-events-none">
            {/* 1. SPINNER (If Checking) */}
            {isCheckingUsername && (
              <svg
                className="animate-spin h-5 w-5 text-teal-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            )}

            {/* 2. GREEN TICK (Only if API confirmed available) */}
            {!isCheckingUsername &&
              isUsernameAvailable &&
              !formik.errors.username && (
                <svg
                  className="h-5 w-5 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}

            {/* 3. RED CROSS (Taken) */}
            {!isCheckingUsername && formik.errors.username && (
              <svg
                className="h-5 w-5 text-red-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            )}
          </div>
        </div>

        {/* ✅ Password Field with Eye Toggle */}
        <div className="relative">
          <FormikTextField
            formik={formik}
            type={showPassword ? "text" : "password"}
            formikError={formik.errors.password}
            formikTouch={formik.touched.password}
            placeholder="Enter Your Password"
            label="Password"
            name="password"
            id="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            inputClassName="pr-10" // Add padding to avoid overlap
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[38px] text-gray-500 hover:text-teal-600 transition-colors focus:outline-none"
            title={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
          </button>
        </div>

        {/* ✅ Confirm Password Field with Eye Toggle */}
        <div className="relative">
          <FormikTextField
            formik={formik}
            type={showConfirmPassword ? "text" : "password"}
            formikError={formik.errors.confirmPassword}
            formikTouch={formik.touched.confirmPassword}
            placeholder="Confirm Your Password"
            label="Confirm Password"
            name="confirmPassword"
            id="confirmPassword"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            inputClassName="pr-10" // Add padding to avoid overlap
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-[38px] text-gray-500 hover:text-teal-600 transition-colors focus:outline-none"
            title={showConfirmPassword ? "Hide password" : "Show password"}
          >
            {showConfirmPassword ? <EyeSlashIcon /> : <EyeIcon />}
          </button>
        </div>

        {/* Gender Dropdown */}
        <div className="flex flex-col gap-1">
          <label htmlFor="gender" className="text-white text-sm font-medium">
            Gender
          </label>
          <select
            id="gender"
            name="gender"
            value={formik.values.gender}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={isMetaLoading}
            className={getSelectStyle("gender")}
          >
            <option value="">Select Gender</option>
            {!isMetaLoading &&
              Object.entries(genders).map(([key, label]) =>
                key ? (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ) : null
              )}
          </select>
          {formik.touched.gender && formik.errors.gender && (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.gender}
            </div>
          )}
        </div>

        {/* Grade Dropdown */}
        <div className="flex flex-col gap-1">
          <label htmlFor="grade" className="text-white text-sm font-medium">
            Grade
          </label>
          <select
            id="grade"
            name="grade"
            value={formik.values.grade}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={isMetaLoading}
            className={getSelectStyle("grade")}
          >
            <option value="" label="Select grade" disabled hidden>
              {isMetaLoading ? "Loading grades..." : "Select grade"}
            </option>

            {!isMetaLoading &&
              grades.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name_num ? `Grade ${g.name_num}` : g.name}
                </option>
              ))}
          </select>

          {formik.touched.grade && formik.errors.grade ? (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.grade}
            </div>
          ) : null}
        </div>

        {/* Success Banner */}
        {successMsg && (
          <div className="text-green-700 text-sm font-semibold bg-green-50 border border-green-200 p-3 rounded-lg flex items-center justify-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            {successMsg}
          </div>
        )}

        {/* General Error Banner */}
        {registerError &&
          !registerError?.data?.message?.toLowerCase().includes("username") && (
            <div className="text-red-500 text-center text-sm font-semibold bg-red-100 p-2 rounded">
              {registerError?.data?.message ||
                "Registration failed. Please try again."}
            </div>
          )}

        <Button
          type="submit"
          disabled={
            formik.isSubmitting ||
            isMetaLoading ||
            isRegistering ||
            !!successMsg ||
            isCheckingUsername
          }
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 mt-6 rounded-lg w-full transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isRegistering
            ? "Registering Child..."
            : isCheckingUsername
            ? "Checking Username..."
            : successMsg
            ? "Done!"
            : "Start Learning today!👍"}
        </Button>
      </form>
    </div>
  );
};

export default ComplleteProfileStep4;
