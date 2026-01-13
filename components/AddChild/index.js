import React, { useState } from "react";
import { useRouter } from "next/router";
// Added Link icon here
import { ArrowLeft, Plus, Link as LinkIcon } from "lucide-react";
import LinkAccount from "../LinkAccount";

const AddChild = () => {
  const router = useRouter();
  const [showLinkAccount, setShowLinkAccount] = useState(false);

  return (
    <div className="max-w-2xl mx-auto p-8 rounded text-white mt-10 shadow">
      <div className="flex justify-between items-center mb-6">
        <button
          className="flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 transition-all"
          onClick={() => router.push("/profile")}
        >
          <ArrowLeft className="w-4 h-4 text-white" />
        </button>
      </div>

      {!showLinkAccount ? (
        <>
          <h2 className="text-2xl font-bold mb-8 text-center uppercase tracking-wide">
            Add Account
          </h2>

          <div className="flex flex-col items-center space-y-6">
            {/* Improved Link Account Button */}
            <button
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg w-full max-w-xs transition-all shadow-lg active:scale-95"
              onClick={() => setShowLinkAccount(true)}
            >
              <LinkIcon className="w-5 h-5" />
              <span>Link Existing Account</span>
            </button>

            <div className="flex items-center w-full max-w-xs">
              <div className="flex-1 h-px bg-gray-700"></div>
              <span className="px-4 text-sm text-gray-500 font-medium">OR</span>
              <div className="flex-1 h-px bg-gray-700"></div>
            </div>

            {/* Centered Plus Button */}
            <div className="flex flex-col items-center">
              <p className="text-sm text-gray-400 mb-3">Create New Account</p>
              <button
                type="button"
                className="group w-20 h-20 border-2 border-dashed border-gray-600 bg-transparent rounded-2xl flex items-center justify-center hover:border-blue-500 hover:bg-blue-500/5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <Plus className="w-10 h-10 text-gray-400 group-hover:text-blue-400 transition-colors" />
              </button>
            </div>
          </div>
        </>
      ) : (
        <LinkAccount />
      )}
    </div>
  );
};

export default AddChild;
