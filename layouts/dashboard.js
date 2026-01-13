import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import React from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { useRouter } from "next/router";

import {
  HomeIcon,
  RectangleStackIcon,
  Squares2X2Icon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { Sidebar } from "../components/SideBar";
import { Header } from "../components/Header";
import { useGetProfileQuery } from "../redux/apis/profileApi";

const sidebarNavigation = [
  { name: "Home", href: "/dashboard", icon: HomeIcon },
  { name: "Tournaments", href: "/tournaments", icon: Squares2X2Icon },
  { name: "The Arena", href: "/arenas", icon: UserGroupIcon },
  { name: "Quizzes", href: "/quizzes", icon: RectangleStackIcon },
];
const userNavigation = [
  { id: "profile", name: "Your Profile", href: "/profile" },
  { id: "sign-out", name: "Sign out", href: "/" },
];

console.log("Dashboard layout rendered");

const DashboardLayout = ({ children }) => {
  const dispatch = useDispatch();
  const state = useSelector(
    (state) => state?.authApi?.mutations?.loginDetails?.data?.data
  );
  const existingProfileData = useSelector(
    (state) => state?.profileApi?.queries?.getProfile
  );
  const {
    data: profileData,
    isLoading,
    isFetching,
  } = useGetProfileQuery(existingProfileData ? skipToken : undefined);

  const router = useRouter();
  const [userGrade, setUserGrade] = useState("");

  useEffect(() => {
    !state &&
      router.replace("/").catch((e) => {
        if (!e.cancelled) {
          throw e;
        }
      });
  }, []);

  if (profileData?.grade?.id && userGrade == "") {
    setUserGrade(profileData?.grade?.id);
  }

  const signout = () => {
    dispatch({ type: "userLogout" });
  };

  function addPropsToReactElement(element, props) {
    if (React.isValidElement(element)) {
      return React.cloneElement(element, props);
    }
    return element;
  }

  function addPropsToChildren(children, props) {
    if (!Array.isArray(children)) {
      return addPropsToReactElement(children, props);
    }
    return children.map((childElement) =>
      addPropsToReactElement(childElement, props)
    );
  }

  return (
    // 1. ROOT CONTAINER:
    // Background: bg-gray-50 (Light) / bg-km-bg (Dark - your original color)
    // Text: text-[#3A3A3A] (Light) / text-white (Dark)
    // Global H3 Style: [&_h3]:text-[#079E66] forces all h3 elements inside to be green
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-km-bg text-[#3A3A3A] dark:text-white transition-colors duration-300 [&_h3]:text-[#079E66]">
      {/* 2. LEFT COLUMN: Sidebar Container */}
      {/* Sidebar component handles its own internal bg transparency */}
      <div className="hidden w-1/12 overflow-y-auto md:block">
        <Sidebar navItems={sidebarNavigation} />
      </div>

      {/* 3. RIGHT COLUMN: Header + Main Content */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        {/* Header Component */}
        <Header
          navItemsSidebar={sidebarNavigation}
          navItemsUser={userNavigation}
          signOutFunc={signout}
          profileData={profileData}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto sm:px-6 lg:px-8 py-6">
          {addPropsToChildren(children, {
            profileData,
            userGrade,
            signOutFunc: signout,
            navItemsUser: userNavigation,
          })}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
