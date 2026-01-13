import React, { Fragment, useState, useEffect } from "react";
import { Dialog, Menu, Transition } from "@headlessui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import {
  Bars3BottomLeftIcon,
  PlusIcon,
  XMarkIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { Crown } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { useGetLinkedChildrenQuery } from "../../redux/apis/parentApi";
import { setSelectedChild } from "../../redux/slices/parentSlice"; 
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Header({
  navItemsUser,
  navItemsSidebar,
  signOutFunc,
  profileData,
}) {
  const user = profileData || {};
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // ✅ Initialize Dispatch
  const dispatch = useDispatch();

  // 2. Get User Type from Redux
  const loginData = useSelector((state) => state.authApi?.mutations?.loginDetails?.data?.data);
  const usertype = loginData?.usertype || user?.usertype;

  // 3. Fetch Children from API
  const { data: childrenData } = useGetLinkedChildrenQuery(undefined, {
    skip: usertype !== "parent",
  });
  
  const childrenList = childrenData?.data?.children || [];

  // ✅ 4. Get currently selected child from Global Redux Store (instead of local state)
  const selectedChild = useSelector((state) => state.parent.selectedChild);

  // ✅ 5. Auto-select the first child if available and none selected
  useEffect(() => {
    if (usertype === "parent" && !selectedChild && childrenList.length > 0) {
      dispatch(setSelectedChild(childrenList[0]));
    }
  }, [usertype, childrenList, selectedChild, dispatch]);

  return (
    <>
      {/* Mobile menu (Unchanged) */}
      <Transition.Root show={mobileMenuOpen} as={Fragment}>
        <Dialog as="div" className="relative z-20 md:hidden" onClose={setMobileMenuOpen}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />
          </Transition.Child>

          <div className="fixed inset-0 z-40 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative flex w-full max-w-xs flex-1 flex-col bg-indigo-700 dark:bg-slate-900 pt-5 pb-4">
                <Transition.Child
                  as={Fragment}
                  enter="ease-in-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in-out duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="absolute top-1 right-0 -mr-14 p-1">
                    <button
                      type="button"
                      className="flex h-12 w-12 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-white"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <XMarkIcon className="h-6 w-6 text-white" aria-hidden="true" />
                      <span className="sr-only">Close sidebar</span>
                    </button>
                  </div>
                </Transition.Child>
                {/* Mobile Menu Content (omitted for brevity as it was unchanged) */}
                <div className="flex flex-shrink-0 items-center px-4">
                   {/* ... logo ... */}
                </div>
                <div className="mt-5 h-0 flex-1 overflow-y-auto px-2">
                   {/* ... nav items ... */}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      {/* Main Header */}
      <header className="flex-shrink-0 bg-white dark:bg-km-bg transition-colors duration-300 border-b dark:border-none border-gray-200">
        <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-8">
          <div className="relative flex h-16 items-center justify-between">
            {/* Mobile Menu Button */}
            <button
              type="button"
              className="border-r border-gray-200 px-4 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500 md:hidden"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open sidebar</span>
              <Bars3BottomLeftIcon className="h-6 w-6" aria-hidden="true" />
            </button>

            {/* Search Bar Area */}
            <div className="flex flex-1 justify-center lg:justify-end ml-1">
              <div className="w-full px-2 lg:px-6">
                <label htmlFor="search" className="sr-only">Search projects</label>
                <div className="relative text-indigo-200 focus-within:text-gray-400">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 dark:text-indigo-200" aria-hidden="true" />
                  </div>
                  <input
                    id="search"
                    name="search"
                    className="block w-full rounded-md border border-transparent py-2 pl-10 pr-3 leading-5 sm:text-sm focus:outline-none focus:ring-0
                    bg-gray-100 text-gray-900 placeholder-gray-500 focus:bg-white focus:placeholder-gray-400
                    dark:bg-indigo-400 dark:bg-opacity-25 dark:text-indigo-100 dark:placeholder-indigo-200"
                    placeholder="Search projects"
                    type="search"
                  />
                </div>
              </div>
            </div>

            {/* Right Side Icons */}
            <div className="ml-2 flex items-center space-x-4 sm:ml-6 sm:space-x-6">
              <div className="flex items-center justify-end">
                
                {/* =================================================== */}
                {/* ✅ CHILD SELECTOR DROPDOWN (Parent Only) */}
                {/* =================================================== */}
                {usertype === "parent" && (
                  <Menu as="div" className="relative mr-4 hidden sm:block">
                    <Menu.Button className="flex items-center gap-2 rounded-full bg-gray-50 dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-900 dark:text-gray-200 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                      <div className="flex items-center gap-2">
                        {/* Avatar Circle */}
                        <div className="h-5 w-5 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden">
                          {selectedChild ? (
                             <span className="text-xs text-blue-600 font-bold">
                               {selectedChild.first_name?.[0]?.toUpperCase()}
                             </span>
                          ) : (
                             <PlusIcon className="w-3 h-3 text-blue-600"/>
                          )}
                        </div>
                        <span className="truncate max-w-[100px]">
                          {selectedChild ? selectedChild.first_name : "Select Child"}
                        </span>
                      </div>
                      <ChevronDownIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                    </Menu.Button>

                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white dark:bg-gray-800 py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none border border-gray-100 dark:border-gray-700">
                        {childrenList.length > 0 ? (
                          childrenList.map((child) => (
                            <Menu.Item key={child.id}>
                              {({ active }) => (
                                <button
                                  // ✅ UPDATE: Dispatch action to Redux
                                  onClick={() => dispatch(setSelectedChild(child))}
                                  className={classNames(
                                    active ? "bg-gray-100 dark:bg-gray-700" : "",
                                    "block w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-200"
                                  )}
                                >
                                  {child.first_name} {child.last_name}
                                </button>
                              )}
                            </Menu.Item>
                          ))
                        ) : (
                          <Menu.Item>
                            <span className="block px-4 py-2 text-sm text-gray-500">No children found</span>
                          </Menu.Item>
                        )}

                        {childrenList.length < 2 && (
                          <div className="border-t border-gray-100 dark:border-gray-700 mt-1">
                            <Menu.Item>
                              {({ active }) => (
                                <Link
                                  href="/addchildren"
                                  className={classNames(
                                    active ? "bg-gray-100 dark:bg-gray-700" : "",
                                    "block w-full px-4 py-2 text-left text-sm text-green-600 font-medium"
                                  )}
                                >
                                  + Add New Child
                                </Link>
                              )}
                            </Menu.Item>
                          </div>
                        )}
                      </Menu.Items>
                    </Transition>
                  </Menu>
                )}
                {/* =================================================== */}

                {/* PLUS and Coin Buttons */}
                <div className="flex items-center gap-4 mr-4">
                  <Link href="/plus">
                    <button
                      type="button"
                      className="rounded bg-[#00AA6C] px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#008f5b] transition-colors"
                    >
                      Get PLUS
                    </button>
                  </Link>

                  <Link href="/coin">
                    <div className="relative cursor-pointer transition-transform hover:scale-105 active:scale-95">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 ring-4 ring-amber-500/30">
                        <Crown className="h-6 w-6 text-orange-600 fill-orange-600" strokeWidth={2} />
                      </div>
                    </div>
                  </Link>
                </div>

                {/* User Profile Dropdown */}
                <Menu as="div" className="relative flex-shrink-0">
                  <div>
                    <Menu.Button className="flex rounded-full bg-white text-sm hover:outline-none hover:ring-1 hover:ring-km-Green hover:ring-offset-2">
                      <span className="sr-only">Open user menu</span>
                      <div className="w-11 h-11 rounded-full bg-green-700 flex items-center justify-center border">
                        <span className="text-white text-1xl font-medium">
                          {(user?.first_name?.[0] || "").toUpperCase()}
                          {(user?.last_name?.[0] || "").toUpperCase()}
                        </span>
                      </div>
                    </Menu.Button>
                  </div>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white dark:bg-gray-800 py-1 shadow-lg ring-1 ring-km-Green ring-opacity-5 focus:outline-none">
                      {navItemsUser.map((item) => (
                        <Menu.Item key={item.id}>
                          {({ active }) => (
                            <Link
                              href={item.href}
                              onClick={item.name === "Sign out" ? signOutFunc : undefined}
                              className={classNames(
                                active ? "bg-yellow-100 dark:bg-gray-700" : "",
                                "block px-4 py-2 text-sm text-gray-700 dark:text-gray-200"
                              )}
                            >
                              {item.name}
                            </Link>
                          )}
                        </Menu.Item>
                      ))}
                    </Menu.Items>
                  </Transition>
                </Menu>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}