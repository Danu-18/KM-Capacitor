import React, { useState } from "react";
import { useRouter } from "next/router";
import { Button } from "../../UI/Button";
import { useGetPlatformMetaQuery } from "../../../redux/apis/platformApi";
import { useLinkExistingChildMutation } from "../../../redux/apis/parentApi";

// --- Icons ---
const PlusIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-8 h-8 text-gray-400 group-hover:text-white transition-colors"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4.5v15m7.5-7.5h-15"
    />
  </svg>
);

const LinkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-6 h-6 text-gray-400 group-hover:text-teal-400 transition-colors"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
    />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
    />
  </svg>
);

// --- Modal Component ---
const LinkChildModal = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
  apiError,
  successMessage,
}) => {
  const [usernameInput, setUsernameInput] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Link Existing Child
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Enter the <strong>Username</strong> of the child you want to link.
        </p>

        {/* Input Field */}
        <input
          type="text"
          placeholder="Enter Child's Username"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:ring-2 focus:ring-teal-500 outline-none text-gray-900"
          value={usernameInput}
          onChange={(e) => setUsernameInput(e.target.value)}
          disabled={!!successMessage} // Disable input on success
        />

        {/* ❌ Error Message */}
        {apiError && (
          <div className="text-red-600 text-xs mb-4 font-semibold bg-red-50 border border-red-100 p-3 rounded-lg">
            {apiError}
          </div>
        )}

        {/* ✅ Success Message (Replaces Alert) */}
        {successMessage && (
          <div className="text-green-700 text-xs mb-4 font-semibold bg-green-50 border border-green-100 p-3 rounded-lg flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clipRule="evenodd"
              />
            </svg>
            {successMessage}
          </div>
        )}

        <div className="flex gap-3">
          {/* If success, show only a 'Done' button to close */}
          {successMessage ? (
            <button
              onClick={onClose}
              className="w-full py-2 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800"
            >
              Done
            </button>
          ) : (
            <>
              <button
                onClick={onClose}
                className="flex-1 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                onClick={() => onSubmit(usernameInput)}
                className="flex-1 py-2 rounded-lg bg-teal-600 text-white font-medium hover:bg-teal-700 disabled:opacity-50"
                disabled={isLoading || !usernameInput}
              >
                {isLoading ? "Linking..." : "Link Child"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main Component ---
const CompleteProfileStep3 = ({ onAddChild, onBack }) => {
  // ✅ Accept onBack
  const router = useRouter();

  // Queries
  const { data: apiResponse, isLoading: isMetaLoading } =
    useGetPlatformMetaQuery();

  // Mutations
  const [linkExistingChild, { isLoading: isLinking }] =
    useLinkExistingChildMutation();

  // Local State
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkError, setLinkError] = useState("");
  const [linkSuccess, setLinkSuccess] = useState(""); // ✅ Success State

  const metaData = apiResponse?.data || {
    grades: [],
    subjects: [],
    genders: {},
  };

  // Handlers
  const handleAddClick = () => {
    onAddChild(metaData);
  };

  const handleLinkClick = () => {
    setLinkError("");
    setLinkSuccess(""); // Reset success when opening
    setShowLinkModal(true);
  };

  const handleLinkSubmit = async (username) => {
    setLinkError("");
    setLinkSuccess("");

    try {
      const linkRes = await linkExistingChild({
        student_username: username,
      }).unwrap();
      console.log("Link Success:", linkRes);

      // ✅ Set Success Message instead of Alert
      setLinkSuccess("Child Linked Successfully!");

      // Optional: Close modal automatically after 2 seconds
      // setTimeout(() => setShowLinkModal(false), 2000);
    } catch (err) {
      console.error("Link Failed:", err);
      setLinkError(
        err?.data?.message || "Failed to link child. Check the username."
      );
    }
  };

  if (isMetaLoading) {
    return (
      <div className="text-white text-center mt-10">Loading options...</div>
    );
  }

  return (
    <div className="flex flex-col h-full justify-between min-h-[400px] w-full max-w-lg mx-auto px-4 py-6">
      <div>
        {/* ✅ Header with Back Button */}
        <div className="flex items-start mb-8 text-left">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mr-4 mt-1 p-1 rounded-full text-white hover:bg-white/10 hover:text-teal-300 transition-colors"
              title="Go Back"
            >
              <ArrowLeftIcon />
            </button>
          )}
          <div>
            <h2 className="text-xl font-bold text-white mb-2">
              Register your children
            </h2>
            <p className="text-sm font-medium text-gray-400">
              Create a new account for your child or link an existing one.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* OPTION 1: Register New Child */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleAddClick}
              className="group w-20 h-20 border border-gray-700 bg-transparent rounded-xl flex items-center justify-center hover:border-gray-500 hover:bg-white/5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 flex-shrink-0"
            >
              <PlusIcon />
            </button>
            <div className="flex flex-col">
              <span className="text-white font-semibold">
                Create New Account
              </span>
              <span className="text-gray-400 text-xs">
                For a child who is new to the platform
              </span>
            </div>
          </div>

          {/* OPTION 2: Link Existing Child */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleLinkClick}
              className="group w-20 h-20 border border-gray-700 bg-transparent rounded-xl flex items-center justify-center hover:border-teal-500 hover:bg-teal-500/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 flex-shrink-0"
            >
              <LinkIcon />
            </button>
            <div className="flex flex-col">
              <span className="text-white font-semibold">
                Link Existing Account
              </span>
              <span className="text-gray-400 text-xs">
                Enter Username to add an existing user
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <Button
          type="button"
          className="w-full bg-km-green hover:opacity-90 text-white font-bold py-3 rounded-lg transition-all shadow-lg"
          onClick={() => router.push("/dashboard")}
        >
          Start Learning today! 👍
        </Button>
      </div>

      {/* Modal */}
      <LinkChildModal
        isOpen={showLinkModal}
        onClose={() => setShowLinkModal(false)}
        onSubmit={handleLinkSubmit}
        isLoading={isLinking}
        apiError={linkError}
        successMessage={linkSuccess}
      />
    </div>
  );
};

export default CompleteProfileStep3;
