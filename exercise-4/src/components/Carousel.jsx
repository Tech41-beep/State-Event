import React from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import { useState } from "react";

export const Carousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLast, setIsLast] = useState(false);
  const [isFirst, setIsFirst] = useState(true);

  /* You will need to hanle the click on left and right button */
  function onLeftClick(){
    if(currentIndex > 0){
      setCurrentIndex(currentIndex - 1);
      setIsLast(false);
    }
    if(currentIndex - 1 === 0){
      setIsFirst(true);
    }
  }
   function onRightClick() {
    if(currentIndex < images.length -1 ){
      setCurrentIndex(currentIndex+1 );
      setIsFirst(false);
    }
    if(currentIndex + 1 === images.length - 1){
      setIsLast(true);
    }
  }


  /* You will need to manage the cases when we are on the last image or first image*/
   function getLeftArrowClass() {
    return isFirst ? "arrow arrow-left disabled" : "arrow arrow-left";
   }
    function getRightArrowClass() {
    return isLast ? "arrow arrow-right disabled" : "arrow arrow-right";
    }

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill onClick={onLeftClick} className="arrow arrow-left" />

      {/* YOu will need to display the current image, not the first one.. */}
      <img src={images[currentIndex].src} alt={images[currentIndex].alt} className="slide" />
         
      <BsArrowRightCircleFill onClick={onRightClick} className="arrow arrow-right" />
    </div>
  );
};
