import React from "react";
import { useRouter } from "next/router";
import { Button } from "../UI/Button";

const StartingForm = () => {
    const router = useRouter();

    return (
        <div className="mx-auto w-full max-w-sm lg:w-96">
            <div className="text-left p-1">
                {/* Heading */}
                <h1 className="mt-6 text-3xl font-bold tracking-tight text-white">
                    Let's get started👌
                </h1>
                
                {/* Subtext */}
                <p className="mt-2 font-medium text-gray-400">
                    Join out E-learning platofmr today and unlock over 5000+
                    courses and digital assets ready to download
                </p>
            </div>

            <div className="mt-8 flex flex-col gap-4">
                {/* REGISTER BUTTON */}
                <Button
                    type="button"
                    onClick={() => router.push("/register")}
                    className="bg-km-green hover:opacity-90 transition-opacity text-sm font-bold text-white py-3 rounded-lg w-full uppercase"
                >
                    Register
                </Button>

                {/* LOGIN BUTTON */}
                <Button
                    type="button"
                    onClick={() => router.push("/login")}
                    className="bg-km-green hover:opacity-90 transition-opacity text-sm font-bold text-white py-3 rounded-lg w-full uppercase"
                >
                    Login
                </Button>
            </div>
        </div>
    );
};

export default StartingForm;