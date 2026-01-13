import React from "react";
import CardList from "../CardList";

const Skeleton = ({ skeletonSize }) => {
  const size = skeletonSize ? skeletonSize : "w-96 h-96";
  return (
    <div
      className={`to-km-fontColorDark background-animate content-[''] ${size}`}
    ></div>
  );
};

export default Skeleton;
