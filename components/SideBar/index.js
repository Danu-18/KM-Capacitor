import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";
import ThemeToggle from "../ThemeToggle";
import { useSelector } from "react-redux";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export const Sidebar = ({ navItems }) => {
  const router = useRouter();
  const currentPath =
    Object.keys(router.query).length === 0
      ? router.pathname
      : "/" + router.pathname.split("/")[1];

  // Get User Type
  const loginData = useSelector((state) => state.authApi?.mutations?.loginDetails?.data?.data);
  const usertype = loginData?.usertype;

  // Filter Navigation Items
  const filteredNavItems = navItems.filter((item) => {
    const name = item.name.toLowerCase();
    if (usertype === "parent") {
      if (name === "tournaments" || name === "quizzes") return false;
    }
    if (usertype === "teacher") {
      if (name === "tournaments") return false;
    }
    return true;
  });

  return (
    // 1. Added h-full ensures it fills the height of the mobile drawer
    // 2. Added overflow-hidden prevents double scrollbars
    <div className="flex w-full flex-col items-center py-6 h-full bg-white dark:bg-black/20 transition-colors duration-300 overflow-hidden">
      
      {/* Logo Section */}
      <div className="flex-shrink-0 mb-6 flex justify-center w-full">
        <Image
          className="h-12 w-auto object-contain"
          src="/images/Splashimage.png"
          width={80}
          height={80}
          alt="Logo"
          priority
        />
      </div>

      {/* Navigation Links */}
      {/* FIX: Changed `w-{130px}` to `w-full px-4`. 
         This allows the content to be responsive. 
         If you want it narrow on desktop, control the width in the Parent Layout/Div, not here.
      */}
      <div className="flex-1 w-full space-y-2 px-4 overflow-y-auto scrollbar-hide">
        {filteredNavItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={classNames(
              item.href == currentPath
                ? "bg-green-800 text-white"
                : "text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-green-800 dark:hover:text-white",
              "group w-full p-3 rounded-xl flex flex-col items-center text-xs font-medium transition-all duration-200"
            )}
            aria-current={item.href == currentPath ? "page" : undefined}
          >
            <item.icon
              className={classNames(
                item.href == currentPath
                  ? "text-white"
                  : "text-gray-400 group-hover:text-green-800 dark:group-hover:text-white",
                "h-6 w-6 mb-1"
              )}
              aria-hidden="true"
            />
            <span className="text-center">{item.name}</span>
          </Link>
        ))}
      </div>

      {/* Theme Toggle Section */}
      <div className="w-full pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center flex-shrink-0">
        <span className="text-xs text-gray-400 mb-2 font-medium">Theme</span>
        <ThemeToggle />
      </div>
    </div>
  );
};