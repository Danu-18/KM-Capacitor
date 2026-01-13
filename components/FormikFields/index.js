import React from "react";
import ErrorDialog from "../UI/Dialogs/Error";
const formClasses =
  "mb-4 block w-full appearance-none rounded-lg border border-gray-200 bg-white py-[calc(theme(spacing.2)-1px)] px-[calc(theme(spacing.3)-1px)] text-gray-900 placeholder:text-gray-400 focus:border-cyan-500 focus:outline-none focus:ring-cyan-500 sm:text-sm";

function Label({ id, children }) {
  const capitalizeWords = (str) => {
    return str
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };
  return (
    <label
      htmlFor={id}
      className="mb-2 block text-sm font-semibold text-km-fontColorLight"
    >
      {capitalizeWords(children)}
    </label>
  );
}
export const FormikTextField = ({
  formik,
  id,
  name,
  label,
  formikError,
  formikTouch,
  type,
  placeholder,
  value,
  children,
  className,
  ...props
}) => {
  return (
    <div className={className}>
      {label && <Label id={id}>{label}</Label>}
      <input
        className={formClasses}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        {...props}
      />
      {formikTouch && formikError ? <ErrorDialog message={formikError} /> : ""}
      {children}
    </div>
  );
};
