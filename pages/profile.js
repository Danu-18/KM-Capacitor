import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BadgeCheck,
  GraduationCap,
  User,
  Phone,
  Mail,
  MapPin,
  Info,
  Edit2,
  LogOut,
  Plus,
  Save,
  X
} from 'lucide-react'

// Redux & API Imports
import {
  useGetProfileQuery,
  useUpdateAddressMutation,
  useUpdateEmailMutation,
  useUpdateGenderMutation,
  useUpdateNameMutation,
  useSelectGradeMutation,
  useGetGradeOptionsQuery,
} from '../redux/apis/updateProfileApi'
import { useGetLinkedChildrenQuery } from '../redux/apis/parentApi'
import DashboardLayout from '../Layouts/dashboard'

// --- SUB-COMPONENTS ---

// 1. Header Component
const ProfileHeader = ({ user, initials, onChangeGrade }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      // FIX: Background & Border for Light/Dark
      className="bg-white dark:bg-[#111621] rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200 dark:border-gray-800/50 flex flex-col sm:flex-row items-center sm:items-start gap-6 transition-colors duration-300"
    >
      <motion.div whileHover={{ scale: 1.05 }} className="relative">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#06b6d4] to-[#0f766e] flex items-center justify-center text-3xl font-bold text-white shadow-xl ring-4 ring-gray-50 dark:ring-[#0b0e14]">
          {initials}
        </div>
        <div className="absolute bottom-0 right-0 bg-white dark:bg-[#111621] p-1.5 rounded-full ring-2 ring-gray-50 dark:ring-[#0b0e14]">
          <BadgeCheck className="w-6 h-6 text-[#22d3ee] fill-[#22d3ee]/10" />
        </div>
      </motion.div>

      <div className="flex-1 text-center sm:text-left space-y-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight transition-colors">
            {user?.first_name} {user?.last_name}
          </h1>
          <div className="flex items-center justify-center sm:justify-start gap-2 mt-1 text-gray-500 dark:text-gray-400 text-sm font-medium transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]"></span>
            {user?.grade ? `${user.grade.name_num_th} Grade` : 'No Grade Selected'}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: 'rgba(34, 211, 238, 0.1)' }}
          whileTap={{ scale: 0.98 }}
          onClick={onChangeGrade}
          // FIX: Button Colors
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-transparent text-cyan-600 dark:text-[#22d3ee] border border-cyan-600/30 dark:border-[#22d3ee]/30 text-sm font-bold transition-colors hover:border-cyan-600 dark:hover:border-[#22d3ee]"
        >
          <GraduationCap className="w-4 h-4" />
          Change Grade
        </motion.button>
      </div>
    </motion.div>
  )
}

// 2. Children Component
const ChildrenSection = ({ childrenList, onAddChild }) => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 px-1 transition-colors">Your Children</h2>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {childrenList.map((child) => (
          <motion.div
            key={child.id}
            variants={item}
            whileHover={{ y: -4, borderColor: 'rgba(34, 211, 238, 0.4)' }}
            // FIX: Card Backgrounds
            className="group bg-white dark:bg-[#111621] p-4 rounded-xl border border-gray-200 dark:border-gray-800/50 cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-[#161b26]"
          >
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 font-bold group-hover:bg-[#22d3ee]/20 group-hover:text-[#22d3ee] transition-colors">
                {child.first_name?.[0]?.toUpperCase()}{child.last_name?.[0]?.toUpperCase()}
              </div>
              <div>
                <h3 className="text-gray-900 dark:text-white font-medium transition-colors">{child.first_name}</h3>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                  <User className="w-3 h-3" />
                  Student Profile
                </p>
              </div>
            </div>
          </motion.div>
        ))}

        {childrenList.length < 2 && (
          <motion.div
            variants={item}
            onClick={onAddChild}
            whileHover={{ y: -4, borderColor: 'rgba(34, 211, 238, 0.4)' }}
            // FIX: Add Button Backgrounds
            className="group bg-gray-50 dark:bg-[#111621]/50 p-4 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 cursor-pointer transition-colors hover:bg-gray-100 dark:hover:bg-[#161b26] flex items-center justify-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 group-hover:text-[#22d3ee] group-hover:bg-[#22d3ee]/20 transition-colors">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-gray-500 dark:text-gray-400 font-medium group-hover:text-[#22d3ee] transition-colors">Add Child</span>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

// 3. Details Component
const ProfileDetails = ({
  formData,
  isEditing,
  onEditToggle,
  onSave,
  onCancel,
  onChange,
  loadingStates,
  serverError,
  successMessage
}) => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
  }
  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 },
  }

  const InputField = ({ icon: Icon, label, name, value, type = "text", placeholder }) => (
    <div className="space-y-1">
      <label className="text-xs text-gray-500 font-medium ml-1">{label}</label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="w-5 h-5 text-gray-400 group-focus-within:text-[#22d3ee] transition-colors" />
        </div>
        {/* FIX: Input Fields */}
        <input
          type={type}
          name={name}
          value={value || ''}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-gray-50 dark:bg-[#0b0e14] border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:border-[#22d3ee] focus:ring-1 focus:ring-[#22d3ee] transition-all placeholder-gray-400 dark:placeholder-gray-600"
        />
      </div>
    </div>
  )

  const DetailRow = ({ icon: Icon, label, value }) => (
    <motion.div variants={item} className="flex items-start gap-4 group">
      <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800/30 text-gray-500 dark:text-gray-400 group-hover:text-[#22d3ee] group-hover:bg-[#22d3ee]/10 transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-gray-900 dark:text-gray-200 mt-0.5 break-all transition-colors">{value || 'Not set'}</p>
      </div>
    </motion.div>
  )

  const isSaving = Object.values(loadingStates).some(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      // FIX: Details Container Background
      className="bg-white dark:bg-[#111621] rounded-2xl border border-gray-200 dark:border-gray-800/50 overflow-hidden transition-colors duration-300"
    >
      <div className="p-6 border-b border-gray-200 dark:border-gray-800/50 flex justify-between items-center transition-colors">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2 transition-colors">
          <Info className="w-5 h-5 text-[#22d3ee]" />
          Account Details
        </h2>
        {!isEditing && (
            <button 
                onClick={onEditToggle} 
                className="text-cyan-600 dark:text-[#22d3ee] hover:text-cyan-500 dark:hover:text-[#67e8f9] text-sm font-semibold flex items-center gap-1 transition-colors"
            >
                <Edit2 className="w-3 h-3" /> Edit
            </button>
        )}
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {isEditing ? (
            <motion.form
              key="edit-form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
              onSubmit={onSave}
            >
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField icon={User} label="First Name" name="first_name" value={formData.first_name} />
                  <InputField icon={User} label="Last Name" name="last_name" value={formData.last_name} />
               </div>
               <InputField icon={Mail} label="Email Address" name="email" value={formData.email} />
               <InputField icon={MapPin} label="Address" name="address" value={formData.address} />
               
               <div className="space-y-1">
                 <label className="text-xs text-gray-500 font-medium ml-1">Gender</label>
                 <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="w-5 h-5 text-gray-400" />
                    </div>
                    {/* FIX: Select Input */}
                    <select
                        name="gender"
                        value={formData.gender || ""}
                        onChange={onChange}
                        className="w-full bg-gray-50 dark:bg-[#0b0e14] border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:border-[#22d3ee] focus:ring-1 focus:ring-[#22d3ee] appearance-none transition-colors"
                    >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                 </div>
               </div>

               {serverError && <p className="text-red-600 dark:text-red-400 text-sm bg-red-100 dark:bg-red-500/10 p-2 rounded">{serverError}</p>}
               {successMessage && <p className="text-green-600 dark:text-[#22d3ee] text-sm bg-green-100 dark:bg-[#22d3ee]/10 p-2 rounded">{successMessage}</p>}

               <div className="flex gap-3 pt-2">
                 <button
                   type="submit"
                   disabled={isSaving}
                   className="flex-1 bg-[#0891b2] hover:bg-[#06b6d4] text-white py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                 >
                   <Save className="w-4 h-4" />
                   {isSaving ? "Saving..." : "Save Changes"}
                 </button>
                 <button
                   type="button"
                   onClick={onCancel}
                   className="flex-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                 >
                   <X className="w-4 h-4" />
                   Cancel
                 </button>
               </div>
            </motion.form>
          ) : (
            <motion.div
              key="view-details"
              variants={container}
              initial="hidden"
              animate="show"
              className="space-y-6"
            >
              <DetailRow icon={Phone} label="Phone Number" value={formData.phone_number} />
              <div className="h-px bg-gray-200 dark:bg-gray-800/50 transition-colors" />
              <DetailRow icon={User} label="Full Name" value={`${formData.first_name} ${formData.last_name}`} />
              <DetailRow icon={Mail} label="Email Address" value={formData.email} />
              <DetailRow icon={MapPin} label="Address" value={formData.address} />
              <DetailRow icon={User} label="Gender" value={formData.gender} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// --- MAIN PAGE COMPONENT ---

const ProfilePage = () => {
  const router = useRouter()
  const dispatch = useDispatch()

  const { data: profileData, isLoading, isError, refetch } = useGetProfileQuery()
  const { data: childrenData, isLoading: isChildrenLoading } = useGetLinkedChildrenQuery()
  
  const loginData = useSelector((state) => state.authApi?.mutations?.loginDetails?.data?.data)
  const usertype = loginData?.usertype

  const [updateGrade, { isLoading: isGradeUpdating }] = useSelectGradeMutation()
  const [updateName, { isLoading: isNameUpdating }] = useUpdateNameMutation()
  const [updateEmail, { isLoading: isEmailUpdating }] = useUpdateEmailMutation()
  const [updateAddress, { isLoading: isAddressUpdating }] = useUpdateAddressMutation()
  const [updateGender, { isLoading: isGenderUpdating }] = useUpdateGenderMutation()

  const { data: gradeResponse } = useGetGradeOptionsQuery()
  const gradeOptions = gradeResponse?.data.data ?? []

  const [isEditing, setIsEditing] = useState(false)
  const [showGradeModal, setShowGradeModal] = useState(false)
  const [selectedGrade, setSelectedGrade] = useState(null)
  
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    gender: "",
    address: "",
    phone_number: ""
  })
  
  const [serverError, setServerError] = useState(null)
  const [successMessage, setSuccessMessage] = useState("")

  useEffect(() => {
    if (profileData) {
      setFormData({
        first_name: profileData.first_name || "",
        last_name: profileData.last_name || "",
        email: profileData.email || "",
        gender: profileData.gender?.toLowerCase() || "",
        address: profileData.address?.address_1 || "",
        phone_number: profileData.phone_number || ""
      })
    }
  }, [profileData])

  const signOutFunc = () => {
    try {
      dispatch({ type: "userLogout" })
      router.push("/")
    } catch (error) {
      console.error(error)
    }
  }

  const handleEditClick = () => {
    setServerError(null)
    setIsEditing(true)
  }

  const handleCancelEdit = () => {
    if (profileData) {
        setFormData({
            first_name: profileData.first_name || "",
            last_name: profileData.last_name || "",
            email: profileData.email || "",
            gender: profileData.gender?.toLowerCase() || "",
            address: profileData.address?.address_1 || "",
            phone_number: profileData.phone_number || ""
          })
    }
    setIsEditing(false)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setServerError(null)
    setSuccessMessage("")

    try {
      const promises = []
      
      if (formData.first_name?.trim() || formData.last_name?.trim()) {
        promises.push(updateName({ first_name: formData.first_name, last_name: formData.last_name }).unwrap())
      }
      if (formData.email?.trim() !== profileData.email) {
        promises.push(updateEmail({ email: formData.email }).unwrap())
      }
      if (formData.address?.trim() !== profileData.address?.address_1) {
        promises.push(updateAddress({ address: formData.address }).unwrap())
      }
      if (formData.gender && formData.gender !== profileData.gender) {
        promises.push(updateGender({ gender: formData.gender.toLowerCase() }).unwrap())
      }

      await Promise.all(promises)
      await refetch()
      
      setSuccessMessage("Profile updated successfully!")
      setTimeout(() => {
        setSuccessMessage("")
        setIsEditing(false)
      }, 1500)
    } catch (err) {
      console.error("Update failed", err)
      setServerError(err?.data?.message || "Failed to update profile")
    }
  }

  if (isLoading) return (
      <DashboardLayout>
          {/* FIX: Loading State BG */}
          <div className="min-h-screen bg-gray-50 dark:bg-[#0b0e14] flex items-center justify-center text-gray-500 dark:text-gray-400 transition-colors">
              Loading Profile...
          </div>
      </DashboardLayout>
  )

  if (isError) return (
      <DashboardLayout>
          {/* FIX: Error State BG */}
          <div className="min-h-screen bg-gray-50 dark:bg-[#0b0e14] flex items-center justify-center text-red-500 dark:text-red-400 transition-colors">
              Error loading profile.
          </div>
      </DashboardLayout>
  )

  const childrenList = childrenData?.data?.children || []
  const initials = `${formData.first_name?.[0] || ''}${formData.last_name?.[0] || ''}`.toUpperCase()

  return (
    <DashboardLayout>
      {/* FIX: Main Page Background */}
      <div className="min-h-screen bg-gray-50 dark:bg-[#0b0e14] text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
        <div className="max-w-3xl mx-auto space-y-8">
            
          <ProfileHeader 
            user={profileData} 
            initials={initials} 
            onChangeGrade={() => setShowGradeModal(true)} 
          />

          {(usertype === "parent" || profileData?.usertype === "parent") && (
            <ChildrenSection 
                childrenList={childrenList} 
                onAddChild={() => router.push("/addchildren")} 
            />
          )}

          <ProfileDetails 
            formData={formData}
            isEditing={isEditing}
            onEditToggle={handleEditClick}
            onSave={handleSave}
            onCancel={handleCancelEdit}
            onChange={handleInputChange}
            serverError={serverError}
            successMessage={successMessage}
            loadingStates={{ isNameUpdating, isEmailUpdating, isAddressUpdating, isGenderUpdating }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={signOutFunc}
              // FIX: Logout Button
              className="w-full bg-white dark:bg-transparent border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm dark:shadow-none"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </motion.button>
          </motion.div>

          <footer className="text-center text-gray-500 dark:text-gray-600 text-sm pt-8 transition-colors">
            <p>© {new Date().getFullYear()} School Portal. All rights reserved.</p>
          </footer>
        </div>
      </div>

      {showGradeModal && (
        <div className="fixed inset-0 z-50 bg-black/50 dark:bg-black/80 backdrop-blur-sm flex justify-center items-center p-4 transition-colors">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            // FIX: Modal Background
            className="bg-white dark:bg-[#111621] border border-gray-200 dark:border-gray-700 p-6 rounded-2xl w-full max-w-md shadow-2xl transition-colors"
          >
            <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-4 transition-colors">
              Choose Grade
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 max-h-[60vh] overflow-y-auto">
              {gradeOptions.length > 0 ? (
                gradeOptions.map((grade) => (
                  <button
                    key={grade.id}
                    onClick={() => setSelectedGrade(grade.id)}
                    // FIX: Modal Buttons
                    className={`py-3 px-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
                      selectedGrade === grade.id
                        ? "bg-[#0891b2] border-[#0891b2] text-white shadow-lg"
                        : "bg-gray-50 dark:bg-[#0b0e14] text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:border-cyan-500 hover:text-cyan-600 dark:hover:border-[#22d3ee] dark:hover:text-[#22d3ee]"
                    }`}
                  >
                    {grade.name_num_th || grade.name_num}
                  </button>
                ))
              ) : (
                <p className="text-gray-500 col-span-3 text-center">No grades found</p>
              )}
            </div>

            <p className="text-gray-500 mb-6 text-sm text-center">
               Limit: <span className="text-red-500 dark:text-red-400 font-semibold">2 changes</span> per year
            </p>

            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                onClick={() => setShowGradeModal(false)}
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  if (!selectedGrade) return;
                  try {
                    await updateGrade({ grade: selectedGrade }).unwrap();
                    await refetch();
                    setShowGradeModal(false);
                  } catch (err) {
                    alert(err?.data?.message || "Failed");
                  }
                }}
                disabled={isGradeUpdating}
                className="bg-[#0891b2] hover:bg-[#06b6d4] text-white px-6 py-2 rounded-lg font-medium shadow-lg shadow-cyan-900/20 disabled:opacity-50"
              >
                {isGradeUpdating ? "Saving..." : "Confirm"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  )
}

export default ProfilePage