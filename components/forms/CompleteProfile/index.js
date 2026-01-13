import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/router";
import ErrorDialog from "../../UI/Dialogs/Error";
import {
  useGetProfileQuery,
  useCompleteProfileMutation,
} from "../../../redux/apis/profileApi";

import ComplleteProfileStep2 from "./complete-profile-step2";
import ComplleteProfileStep3 from "./complete-profile-step3";
import ComplleteProfileStep4 from "./complete-profile-step4";

const CompleteProfileForm = ({ role }) => {
  const router = useRouter();
  // eslint-disable-next-line no-unused-vars
  const { data: getProfileData, error, isLoading } = useGetProfileQuery();

  const [step, setStep] = useState(2);
  const [showApiEror, setShowApiEror] = useState("");

  const [completeProfile, resultscompleteprofile] =
    useCompleteProfileMutation();

  useEffect(() => {
    if (role === "student") {
      router.push("/dashboard");
    }
  }, [role, router]);

  // --- 2. PARENT FORMIK (Step 2) ---
  const parentFormik = useFormik({
    enableReinitialize: true,
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      username: "",
      password: "",
      role: role,
      gender: "",
      address: "",
      city: "",
      country: "PK",
      grade_id: "",
      subject_id: "",
    },
    validationSchema: Yup.object({
      first_name: Yup.string().required("First Name is required"),
      last_name: Yup.string().required("Last Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      username: Yup.string().required("Username is auto-generated"),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
      gender: Yup.string().required("Gender is required"),
      address: Yup.string().required("Address is required"),
      city: Yup.string().required("City is required"),
      country: Yup.string().required("Country is required"),
      grade_id: Yup.string().when("role", {
        is: (val) => val !== "parent",
        then: () => Yup.string().required("Grade is required"),
        otherwise: () => Yup.string().notRequired(),
      }),
      subject_id: Yup.string().when("role", {
        is: (val) => val !== "parent",
        then: () => Yup.string().required("Subject is required"),
        otherwise: () => Yup.string().notRequired(),
      }),
    }),
    onSubmit: async (values) => {
      setShowApiEror("");
      try {
        const response = await completeProfile(values).unwrap();
        console.log("✅ Profile Complete Success:", response);

        if (role === "teacher") {
          router.push("/dashboard");
        } else {
          setStep(3); // Move to Add Child step
        }
      } catch (err) {
        console.error("❌ Profile Complete Failed:", err);
        const errorMessage =
          err?.data?.message || "An error occurred. Please try again.";
        setShowApiEror(errorMessage);

        if (errorMessage.toLowerCase().includes("email")) {
          parentFormik.setFieldError(
            "email",
            "The email has already been taken."
          );
        }
      }
    },
  });

  // --- 3. CHILD FORMIK (Step 4) ---
  const childFormik = useFormik({
    initialValues: {
      first_name: "",
      last_name: "",
      gender: "",
      username: "",
      password: "",
      confirmPassword: "",
      grade: "",
    },
    validationSchema: Yup.object({
      first_name: Yup.string().required("First Name is required"),
      last_name: Yup.string().required("Last Name is required"),
      gender: Yup.string().required("Gender is required"),
      username: Yup.string().required("Username is required"),
      password: Yup.string().required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm Password is required"),
      grade: Yup.string().required("Grade is required"),
    }),
    onSubmit: (values) => {
      console.log("Child form validated");
    },
  });

  // --- EFFECT: Handle Profile Mutation Success (Redundant but kept as per request) ---
  useEffect(() => {
    if (resultscompleteprofile.isSuccess) {
      if (resultscompleteprofile.data?.error) {
        setShowApiEror(resultscompleteprofile.data.message);
      } else {
        if (role === "teacher") {
          router.push("/dashboard");
        } else {
          setStep(3);
        }
      }
    } else if (resultscompleteprofile.isError) {
      setShowApiEror(
        resultscompleteprofile.error?.data?.message || "An error occurred"
      );
    }
  }, [resultscompleteprofile, router, role]);

  // ✅ 4. PREVENT RENDERING FOR STUDENT
  // If role is student, return null so they don't see the form before the redirect happens.
  if (role === "student") {
    return null;
  }

  const showContent = () => {
    if (step === 2) {
      return <ComplleteProfileStep2 formik={parentFormik} />;
    }

    if (role === "teacher") return null;

    if (step === 3) {
      return <ComplleteProfileStep3 onAddChild={() => setStep(4)} />;
    } else if (step === 4) {
      return <ComplleteProfileStep4 formik={childFormik} />;
    }
  };

  return (
    <div className="mx-auto  max-w-xl w-full">
      {showContent()}
      {showApiEror && <ErrorDialog message={showApiEror} />}
    </div>
  );
};

export default CompleteProfileForm;
