import React, { useState } from "react";
import { useDispatch } from "react-redux";

const ComplleteProfileStep1 = ({ changeStep }) => {
  const dispatch = useDispatch();
  const [selectedRole, setSelectedRole] = useState("Student");

  // Updated styling to match the "Good" image
  const roles = [
    { id: "Student", label: "Student" },
    { id: "Teacher", label: "Teacher" },
    { id: "Parent", label: "Parent" },
  ];

  const handleBegin = () => {
    if (selectedRole) {
      changeStep();
    }
  };

  return (
    // 1. 'mx-auto' keeps the component centered on the screen horizontally
    // 2. 'text-left' forces all text inside to align left
    // 3. 'max-w-2xl' makes it wide enough to look like the design
    <div className="w-full max-w-2xl mx-auto p-6 md:p-10 text-left">
      
      {/* --- Progress Indicator (Left Aligned) --- */}
      <div className="flex items-center gap-3 mb-8">
        <div className="h-1.5 w-16 bg-emerald-500 rounded-full" />
        <div className="h-1.5 w-16 bg-zinc-700 rounded-full" />
        <div className="h-1.5 w-16 bg-zinc-700 rounded-full" />
      </div>

      {/* --- Header (Left Aligned) --- */}
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-light text-white mb-3 tracking-tight">
          Tell us about yourself
        </h1>
        <p className="text-zinc-500 text-lg">
          Welcome to a non-stop adventure.
          <br />
          Personalize your journey below.
        </p>
      </div>

      {/* --- Role Selection Cards (Left Aligned Content) --- */}
      <div className="space-y-4 mb-10">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => setSelectedRole(role.id)}
            className={`
              w-full py-5 px-6 rounded-2xl text-left text-lg font-medium
              transition-all duration-200 ease-out border outline-none flex items-center
              ${
                selectedRole === role.id
                  ? "bg-zinc-800 text-white border-emerald-500 ring-1 ring-emerald-500" // Active State
                  : "bg-zinc-900 text-zinc-400 border-transparent hover:bg-zinc-800 hover:text-zinc-200" // Inactive State
              }
            `}
          >
            {role.label}
          </button>
        ))}
      </div>

      {/* --- Begin Button --- */}
      <button
        onClick={handleBegin}
        disabled={!selectedRole}
        className={`
          w-full py-4 rounded-xl text-lg font-semibold
          transition-all duration-200 ease-out
          ${
            selectedRole
              ? "bg-emerald-500 text-white hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
              : "bg-emerald-500/50 text-white/50 cursor-not-allowed"
          }
        `}
      >
        Begin
      </button>

    </div>
  );
};

export default ComplleteProfileStep1;