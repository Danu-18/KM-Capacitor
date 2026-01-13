import DashboardLayout from "../../layouts/dashboard"; // Check if path is "../layouts" or "../Layouts" based on your project
import { Crown } from "lucide-react";

export default function CoinPage() {
  return (
    // FIX 1: Main Container Text Color
    // Light Mode: text-gray-900
    // Dark Mode: text-white
    <div className="w-full text-gray-900 dark:text-white mt-6 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          
          {/* Gold Coin Card */}
          {/* FIX 2: Card Background
             - Light Mode: bg-white + border + shadow
             - Dark Mode: bg-[#2a2a2a] (Original) + no border
          */}
          <div className="bg-white dark:bg-[#2a2a2a] rounded-2xl p-6 transition-all duration-300 shadow-md border border-gray-100 dark:border-none dark:shadow-none">
            <div className="flex items-start justify-between">
              <div className="space-y-4">
                {/* Gold Coin Icon - Kept same as it looks good on both */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg">
                  <div className="w-8 h-8 rounded-full border-2 border-yellow-200/30 flex items-center justify-center">
                    <Crown className="w-5 h-5 text-yellow-100" />
                  </div>
                </div>

                {/* Text Content */}
                <div>
                  {/* FIX 3: Sublabel Color */}
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    Available Gold Coins
                  </p>
                  <p className="text-4xl font-semibold">8</p>
                </div>
              </div>

              {/* Arrow Button */}
              {/* FIX 4: Button Background */}
              <button className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center hover:bg-emerald-200 dark:hover:bg-emerald-500/30 transition-colors">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#10b981" // Emerald-500 matches both themes well
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Silver Coin Card */}
          <div className="bg-white dark:bg-[#2a2a2a] rounded-2xl p-6 transition-all duration-300 shadow-md border border-gray-100 dark:border-none dark:shadow-none">
            <div className="flex items-start justify-between">
              <div className="space-y-4">
                {/* Silver Coin Icon */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center shadow-lg">
                  <div className="w-8 h-8 rounded-full border-2 border-gray-100/30 flex items-center justify-center">
                    <Crown className="w-5 h-5 text-gray-100" />
                  </div>
                </div>

                {/* Text Content */}
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    Available Silver Coins
                  </p>
                  <p className="text-4xl font-semibold">15,000</p>
                </div>
              </div>

              {/* Arrow Button */}
              <button className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center hover:bg-emerald-200 dark:hover:bg-emerald-500/30 transition-colors">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

CoinPage.getLayout = function getLayout(page) {
  return <DashboardLayout>{page}</DashboardLayout>;
};