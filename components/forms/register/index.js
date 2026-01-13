import React, { useState } from "react"; 
import { useRouter } from "next/router";
import { Button } from "../../UI/Button"; 
import ParentForm from "./parent";
import TeacherForm from "./teacher";

const RegisterForm = () => {
    const router = useRouter();
    
    // --- FIX: Define ALL hooks at the top level ---
    const [showParentForm, setShowParentForm] = useState(false);
    const [showTeacherForm, setShowTeacherForm] = useState(false);

    // --- Conditional Returns come AFTER hooks ---
    if (showParentForm) return <ParentForm />;
    if (showTeacherForm) return <TeacherForm />;

    return (
        <div className="mx-auto w-full max-w-sm lg:w-96">
            <div className="text-left p-1">
                <h1 className="mt-6 text-3xl font-bold tracking-tight text-white uppercase">
                    Register
                </h1>
                <p className="mt-2 font-medium text-gray-400">
                    Join our E-learning platform today and unlock over 5000+
                    courses and digital assets ready to download
                </p>
            </div>

            <div className="mt-8 flex flex-col gap-4">
                {/* TEACHER BUTTON */}
                <Button
                    type="button"
                    onClick={() => setShowTeacherForm(true)}
                    className="bg-km-green hover:opacity-90 transition-opacity text-sm font-bold text-white py-3 rounded-lg w-full uppercase"
                >
                    As a Teacher
                </Button>

                {/* PARENT BUTTON */}
                <Button
                    type="button"
                    onClick={() => setShowParentForm(true)}
                    className="bg-km-green hover:opacity-90 transition-opacity text-sm font-bold text-white py-3 rounded-lg w-full uppercase"
                >
                    As a Parent
                </Button>
            </div>
        </div>
    );
};

export default RegisterForm;