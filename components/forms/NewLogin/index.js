import React, { useState } from "react";
import { Button } from "../../UI/Button";
// import LoginForm from "../../forms/login";
import { useRouter } from "next/router";

const Form = () => {
  const router = useRouter();

  // const [showLogin, setShowLogin] = useState(false);
  // const [identifierType, setIdentifierType] = useState(""); // <-- FIXED

  // if (showLogin)
  //   return (
  //     <LoginForm
  //       identifierType={identifierType}
  //       setIdentifierType={setIdentifierType}
  //     />
  //   );

  return (
    <div className="mx-auto w-full max-w-sm lg:w-96 p-6 bg-[#00000055] rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.35)]">
      <div className="text-left p-1">
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-km-fontColorDark">
          Let's get started👌
        </h1>
        <p className="font-medium text-km-fontColorDark pt-4">
          Join our E-learning platform today and unlock 5000+ courses.
        </p>
      </div>

      <div className="mt-6 text-km-fontColorDark text-center">
        <Button
          type="button"
          className="bg-km-green text-sm text-white py-3 mt-6 rounded-lg w-full"
          // onClick={() => setShowLogin(true)}
          onClick={() => router.push("/login")} // or "/dashboard" after login
        >
          Login
        </Button>

        <Button
          type="button"
          className="bg-km-green text-sm text-white py-3 mt-6 rounded-lg w-full"
          onClick={() => router.push("/register")}
        >
          Register
        </Button>
      </div>
    </div>
  );
};

export default Form;
