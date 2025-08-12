// import React, { useEffect, useRef, useState } from 'react';
// import { useLocation } from 'react-router-dom';
// import arrowup from './ArrowUp.svg'

// const ScrollToTopButton = () => {
//   const btnRef = useRef(null);
//   const location = useLocation();
//   const path = location.pathname;
//   const [showArrow, setShowArrow] = useState(false);
//   const [isScrolling, setIsScrolling] = useState(false);
//   const [timeoutId, setTimeoutId] = useState(null);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [path]);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolling(true);
//       setShowArrow(true);

//       if (timeoutId) {
//         clearTimeout(timeoutId);
//       }

//       const newTimeoutId = setTimeout(() => {
//         setIsScrolling(false);
//         setShowArrow(false);
//       }, 800);

//       setTimeoutId(newTimeoutId);
//     };

//     window.addEventListener('scroll', handleScroll);

//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//       if (timeoutId) {
//         clearTimeout(timeoutId);
//       }
//     };
//   }, [timeoutId]);

//   const handleScrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   return (
//     <button
//       ref={btnRef}
//       onClick={handleScrollToTop}
//       style={{
//         position: 'fixed',
//         bottom: '50px',
//         right: '35px',
//         zIndex: '999',
//         transition: 'opacity 0.9s ease-in-out',
//         opacity: showArrow ? 1 : 0,
//       }}
//       className="animate-bounce"
//     >
//       <img
//         src={arrowup}
//         alt="ArrowUp"
//         className="w-10 h-10"
//       />
//     </button>
//   );
// };

// export default ScrollToTopButton;

import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import arrowup from "./ArrowUp.svg";
import whatsapp from "./whatsapp.svg";

const ScrollToTopButton = () => {
  const btnRef = useRef(null);
  const location = useLocation();
  const path = location.pathname;
  const [showArrow, setShowArrow] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      setShowArrow(true);

      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      const newTimeoutId = setTimeout(() => {
        setIsScrolling(false);
        setShowArrow(false);
      }, 800);

      setTimeoutId(newTimeoutId);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [timeoutId]);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <button
        ref={btnRef}
        onClick={handleScrollToTop}
        style={{
          position: "fixed",

          bottom: "110px",
          right: "35px",
          zIndex: "999",
          // transition: 'opacity 0.9s ease-in-out',
          // opacity: showArrow ? 1 : 0,
        }}
        // className="animate-bounce"
      >
        <img
          src={arrowup}
          alt="ArrowUp"
          className="w-25 h-10 sm:w-12 sm:h-12 sm:pl-2 pl-6 animate-bounce"
          style={{ opacity: showArrow ? 3 : 0 }}
        />
        <a href="https://user.dooper.in/" target="blank">
          <img
            src={whatsapp}
            alt="whatsapp"
            className="fixed bottom-9 right-0  w-24 h-14 sm:pl-0 sm:pr-6 pl-12 sm:w-20 sm:h-20 "
          />
        </a>

        {/*     yashvi  code  <a
  href="https://user.dooper.in/"
  target="_blank"git push -u origin main
  rel="noopener noreferrer"
  className="fixed bottom-8 right-6 z-50 sm:bottom-20 sm:right-10"
>
  <img
    src={whatsapp}
    alt="whatsapp"
    className="w-14 h-14 sm:w-16 sm:h-16"
  />
</a>  

 */}
      </button>
    </>
  );
};

export default ScrollToTopButton;
