import React, { useEffect, useState } from "react";
import { FormikTextField } from "../../FormikFields";
import { Button } from "../../UI/Button";
import { useGetPlatformMetaQuery } from "../../../redux/apis/platformApi";

// --- Icons ---
const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const EyeSlashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
  </svg>
);

const CompleteProfileStep2 = ({ formik }) => {
  // 1. Fetch Metadata from API
  const {
    data: apiResponse,
    isLoading: isMetaLoading,
    error: metaError,
  } = useGetPlatformMetaQuery();

  // 2. Local state for data
  const [metaData, setMetaData] = useState({
    countries: [],
    cities: [],
    grades: [],
    subjects: [],
    genders: {},
  });

  const [filteredCities, setFilteredCities] = useState([]);

  // ✅ New State for Password Toggle
  const [showPassword, setShowPassword] = useState(false);

  const values = formik?.values || {};
  const {
    setFieldValue,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    isSubmitting,
  } = formik || {};

  const { email, username, role } = values;

  // 3. Load API Data into State
  useEffect(() => {
    if (apiResponse?.data) {
      setMetaData({
        countries: apiResponse.data.countries || [],
        cities: apiResponse.data.cities || [],
        grades: apiResponse.data.grades || [],
        subjects: apiResponse.data.subjects || [],
        genders: apiResponse.data.genders || {},
      });
    }
  }, [apiResponse]);

  // 4. Auto-generate username
  useEffect(() => {
    if (!email) return;
    const generated = email.split("@")[0];
    if (generated && generated !== username) {
      setFieldValue("username", generated);
    }
  }, [email, username, setFieldValue]);

  // 5. Filter Cities based on Country Selection
  useEffect(() => {
    if (values.country && metaData.countries.length > 0) {
      const selectedCountryObj = metaData.countries.find(
        (c) => c.code === values.country
      );

      if (selectedCountryObj) {
        const filtered = metaData.cities.filter(
          (city) => city.country_id === selectedCountryObj.id
        );
        setFilteredCities(filtered);
      } else {
        setFilteredCities([]);
      }
    } else {
      setFilteredCities([]);
    }
  }, [values.country, metaData.countries, metaData.cities]);

  // Form submit handler
  const onFormSubmit = (e) => {
    e.preventDefault();
    handleSubmit(e);
  };

  const labelStyle = "block text-sm font-semibold text-white mb-2";

  // Shared Select Style with Error State
  const getSelectStyle = (fieldName) =>
    `block w-full rounded-lg border-0 py-2.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ${
      touched?.[fieldName] && errors?.[fieldName]
        ? "ring-red-500 focus:ring-red-500"
        : "ring-gray-300 focus:ring-teal-500"
    } focus:ring-2 focus:ring-inset sm:text-sm transition-all disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed`;

  // --- Render ---

  if (isMetaLoading) {
    return (
      <div className="text-white text-center py-10">Loading form data...</div>
    );
  }

  if (metaError) {
    return (
      <div className="text-red-400 text-center py-10">
        Error loading options. Please refresh.
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center w-full max-w-screen-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Hi there 👋</h1>
        <p className="text-gray-200 mt-1">
          Let's wrap up your profile details.
        </p>
      </div>

      <form onSubmit={onFormSubmit} className="w-full" autoComplete="off">
        <div className="grid grid-cols-12 gap-x-10 gap-y-6">
          {/* First Name */}
          <div className="col-span-12 lg:col-span-6">
            <FormikTextField
              formik={formik}
              label="First Name"
              name="first_name"
              placeholder="First Name"
              value={values.first_name}
              onChange={handleChange}
              onBlur={handleBlur}
              labelClassName="text-white"
              formikError={errors.first_name}
              formikTouch={touched.first_name}
            />
          </div>

          {/* Last Name */}
          <div className="col-span-12 lg:col-span-6">
            <FormikTextField
              formik={formik}
              label="Last Name"
              name="last_name"
              placeholder="Last Name"
              value={values.last_name}
              onChange={handleChange}
              onBlur={handleBlur}
              labelClassName="text-white"
              formikError={errors.last_name}
              formikTouch={touched.last_name}
            />
          </div>

          {/* Email */}
          <div className="col-span-12 lg:col-span-6">
            <FormikTextField
              formik={formik}
              type="email"
              label="Email"
              name="email"
              placeholder="name@example.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              labelClassName="text-white"
              formikError={errors.email}
              formikTouch={touched.email}
            />
          </div>

          {/* Username */}
          <div className="col-span-12 lg:col-span-6">
            <FormikTextField
              formik={formik}
              label="Username"
              name="username"
              placeholder="Auto-generated"
              value={values.username}
              readOnly
              inputClassName="bg-gray-200 cursor-not-allowed text-gray-500"
              labelClassName="text-white"
              formikError={errors.username}
              formikTouch={touched.username}
            />
          </div>

          {/* Password - UPDATED WITH EYE ICON */}
          <div className="col-span-12 lg:col-span-6">
            <div className="relative">
                <FormikTextField
                formik={formik}
                type={showPassword ? "text" : "password"} // Dynamic type
                label="Password"
                name="password"
                placeholder="••••••••"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                labelClassName="text-white"
                inputClassName="pr-10" // Add padding to right
                formikError={errors.password}
                formikTouch={touched.password}
                autoComplete="new-password"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-[38px] text-gray-500 hover:text-teal-600 transition-colors focus:outline-none"
                    title={showPassword ? "Hide password" : "Show password"}
                >
                    {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
            </div>
          </div>

          {/* Gender */}
          <div className="col-span-12 lg:col-span-6">
            <label className={labelStyle}>Gender</label>
            <select
              name="gender"
              value={values.gender}
              onChange={handleChange}
              onBlur={handleBlur}
              className={getSelectStyle("gender")}
            >
              <option value="">Select Gender</option>
              {metaData.genders &&
                Object.entries(metaData.genders).map(([key, label]) =>
                  key ? (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ) : null
                )}
            </select>
            {touched?.gender && errors?.gender && (
              <p className="text-red-400 text-xs mt-1 font-semibold">
                {errors.gender}
              </p>
            )}
          </div>

          {/* Address */}
          <div className="col-span-12">
            <FormikTextField
              formik={formik}
              label="Address"
              name="address"
              placeholder="Full Street Address"
              value={values.address}
              onChange={handleChange}
              onBlur={handleBlur}
              labelClassName="text-white"
              formikError={errors.address}
              formikTouch={touched.address}
            />
          </div>

          {/* Country (Hardcoded & Read-Only) */}
          <div className="col-span-12 lg:col-span-6">
            <label className={labelStyle}>Country</label>
            <select
              name="country"
              value={values.country}
              readOnly={true}
              onChange={() => {}}
              className={getSelectStyle("country")}
              disabled={true}
            >
              <option value="PK">Pakistan</option>
            </select>
            {touched?.country && errors?.country && (
              <p className="text-red-400 text-xs mt-1 font-semibold">
                {errors.country}
              </p>
            )}
          </div>

          {/* City */}
          <div className="col-span-12 lg:col-span-6">
            <label className={labelStyle}>City</label>
            <select
              name="city"
              value={values.city}
              onChange={handleChange}
              onBlur={handleBlur}
              className={getSelectStyle("city")}
            >
              <option value="">Select City</option>
              {filteredCities.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            {touched?.city && errors?.city && (
              <p className="text-red-400 text-xs mt-1 font-semibold">
                {errors.city}
              </p>
            )}
          </div>

          {/* Conditional: Grade & Subject (Hidden for Parents) */}
          {role !== "parent" && (
            <>
              <div className="col-span-12 lg:col-span-6">
                <label className={labelStyle}>Grade</label>
                <select
                  name="grade_id"
                  value={values.grade_id}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={getSelectStyle("grade_id")}
                  disabled={isMetaLoading}
                >
                  <option value="">Select Grade</option>
                  {metaData.grades.map((g) => (
                    <option key={g.id} value={g.id}>
                      Grade {g.name_num}
                    </option>
                  ))}
                </select>
                {touched?.grade_id && errors?.grade_id && (
                  <p className="text-red-400 text-xs mt-1 font-semibold">
                    {errors.grade_id}
                  </p>
                )}
              </div>

              <div className="col-span-12 lg:col-span-6">
                <label className={labelStyle}>Subject</label>
                <select
                  name="subject_id"
                  value={values.subject_id}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={getSelectStyle("subject_id")}
                  disabled={isMetaLoading}
                >
                  <option value="">Select Subject</option>
                  {metaData.subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
                {touched?.subject_id && errors?.subject_id && (
                  <p className="text-red-400 text-xs mt-1 font-semibold">
                    {errors.subject_id}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        <div className="mt-10">
          <Button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-teal-400 to-teal-600 text-white font-bold text-lg hover:from-teal-500 hover:to-teal-700 transition-all shadow-lg"
            disabled={isSubmitting || isMetaLoading}
          >
            {isMetaLoading ? "Loading Data..." : "Start Learning Today 🚀"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CompleteProfileStep2;