import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Footer = () => {
  const location = useLocation();
  const path = location.pathname;
  const navigate = useNavigate();
  
  const currentYear = new Date().getFullYear(); // yashvi code

  const [openSection, setOpenSection] = useState(null);
  const [openOther, setOpenOther] = useState(false);
  const [openQuick, setOpenQuick] = useState(false);
  const [openLink, setOpenLink] = useState(false);
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (!element) {
      console.error(`Element with id '${id}' not found.`);
      return;
    }
    const headerOffset = 0; // Adjust this value based on your fixed header height
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    // if (element) {
    // element.scrollIntoView({ behavior: 'smooth'});
    // }
  };

  const handleNavigation = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        scrollToSection(id);
      }, 100); // Slight delay to ensure the page has navigated
    } else {
      scrollToSection(id);
    }
  };

  useEffect(() => {
    const hash = location.hash;
    if (hash) {
      const id = hash.replace("#", "");
      scrollToSection(id);
    }
  }, [location]);
  return (
    <>
      <div className="hidden md:inline-flex flex-col w-full">
        <div className="bg-[#B60336] py-[40px] px-[100px] flex justify-between">
          <div className="space-y-5">
            <img
              src="/Assets/CompanyLogoWhite.png"
              alt="Dooper logo"
              className="w-[10rem]"
            />
            <a href="tel: +91 6375596006">
              <div className="flex items-center space-x-3 mt-[20px]">
                <img
                  src="/Assets/PhoneIconWhite.png"
                  alt="phone icon"
                  className="w-[40px]"
                />
                <div className="text-white">
                  <p>Phone</p>
                  <p>+91 6375596006 </p>
                </div>
              </div>
            </a>
            <a href="mailto: help@dooper.gmail.com">
              <div className="flex items-center space-x-3 mt-[20px]">
                <img
                  src="/Assets/MailIconWhite.png"
                  alt="gmail icon"
                  className="w-[40px]"
                />
                <div className="text-white">
                  <p>Mail</p>
                  <p>help@dooper.gmail.com</p>
                </div>
              </div>
            </a>
          </div>

          <div className="text-white">
            <p className="font-semibold text-[18px]">Menu</p>
            <br />
            <ul className="list-disc text-white space-y-2 ml-[15px]">
              <Link to={"/"}>
                <li className="mt-[5px]">Home</li>
              </Link>
              <Link to={"/urgentcare"}>
                <li className="mt-[5px]">Urgent Care</li>
              </Link>
              <Link to={"/labs"}>
                <li className="mt-[5px]">Health Checkup</li>
              </Link>
              <Link to={"/healthconcerns"}>
                <li className="mt-[5px]">Health Concerns</li>
              </Link>

              <Link to={"/"}>
                <li className="mt-[5px]">How it Works</li>
              </Link>
              <Link to={"/about"}>
                <li className="mt-[5px]">About US</li>
              </Link>
              <Link to={"/contact"}>
                <li className="mt-[5px]">Contact Us</li>
              </Link>
              <Link to={"/"}>
                <li className="mt-[5px]">Join Us</li>
              </Link>
            </ul>
          </div>

          <div className="text-white">
            <p className="font-semibold text-[18px]">Quick Links</p>
            <br />
            <ul className="list-disc text-white space-y-2 ml-[15px]">
              <Link to={"/pricing"}>
                <li className="mt-[5px]">Pricing</li>
              </Link>
              <Link to={"/doctors"}>
                <li className="mt-[5px]">Doctors</li>
              </Link>
              <Link to="/" onClick={() => handleNavigation("services")}>
                <li className="mt-[5px]">Services</li>
              </Link>
              <Link to="/" onClick={() => handleNavigation("testimonials1")}>
                <li className="mt-[5px]">Testimonials</li>
              </Link>
              <Link to="/" onClick={() => handleNavigation("faq1")}>
                <li className="mt-[5px]">FAQs</li>
              </Link>
            </ul>
          </div>

          <div className="text-white">
            <p className="font-semibold text-[18px]">Other</p>
            <br />
            <ul className="list-disc text-white space-y-2 ml-[15px]">
              <Link to={"https://user.dooper.in/signup/"}>
                <li className="mt-[5px]">Make Appointment</li>
              </Link>
              <Link to={"https://user.dooper.in/"}>
                <li className="mt-[5px]">Emergency Call</li>
              </Link>
              {/* <Link to={'/'}><li className='mt-[5px]'>Testimonials</li></Link> */}
              <Link to="/" onClick={() => handleNavigation("testimonials1")}>
                <li className="mt-[5px]">Testimonials</li>
              </Link>
            </ul>
          </div>

          <div className="text-white">
            <p className="font-semibold text-[18px]">Links</p>
            <br />
            <ul className="list-disc text-white space-y-2 ml-[15px]">
              <Link to={"/blogs"}>
                <li className="mt-[5px]">Blogs</li>
              </Link>
              <Link to={"/privacy"}>
                <li className="mt-[5px]">Privacy Policy</li>
              </Link>
              <Link to={"/terms"}>
                <li className="mt-[5px]">Terms and Conditions</li>
              </Link>
            </ul>
          </div>

          <div className="text-white">
            <p className="font-semibold text-[18px]">Connect with us</p>
            <br />
            <div className="flex justify-between space-x-3">
              <a href="https://www.instagram.com/dooperhealth/">
                <img
                  src="/Assets/InstagramIconWhite.png"
                  alt="instagramIcon"
                  className="w-[35px]"
                />
              </a>
              <a href="https://www.facebook.com/Dooperhealth/">
                <img
                  src="/Assets/FacebookIconWhite.png"
                  alt="facebook Icon"
                  className="w-[35px]"
                />
              </a>
              <a href="https://www.linkedin.com/company/dooperhealth/">
                <img
                  src="/Assets/LinkedinIconWhite.png"
                  alt="linkedin Icon"
                  className="w-[35px]"
                />
              </a>
            </div>
          </div>
        </div>
        <div className="bg-[#B60336] py-[10px] px-[100px] flex justify-center mt-[1px]">
          <p className="text-center text-white">
            Copyright © {currentYear} | All rights reserved by dooper
          </p>
        </div>
      </div>

      {/* this is for small  */}

      <div className="md:hidden w-full">
        <div className=" bg-[#B60336] py-[43px] px-[20px] flex flex-col items-center">
          <img
            src="/Assets/CompanyLogoWhite.png"
            alt="Dooper logo"
            className="w-[10rem]"
          />
          <div className="flex items-center justify-between w-full">
            <a href="tel: 1 23 456 7980">
              <div className="flex items-center space-x-3 mt-[20px]">
                <img
                  src="/Assets/PhoneIconWhite.png"
                  alt="phone icon"
                  className="w-[30px]"
                />
                <div className="text-white">
                  <p className="text-[12px] font-medium">Phone</p>
                  <p className="text-[12px] font-medium">+91 6375596006</p>
                </div>
              </div>
            </a>
            <a href="mailto: help@dooper.gmail.com">
              <div className="flex items-center space-x-3 mt-[20px]">
                <img
                  src="/Assets/MailIconWhite.png"
                  alt="gMail icon"
                  className="w-[30px]"
                />
                <div className="text-white">
                  <p className="text-[12px] font-medium">Mail</p>
                  <p className="text-[12px] font-medium">
                    help@dooper.gmail.com
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* <div className='py-[20px] flex flex-col items-center space-y-2 text-white'>
                    <div onClick={() => setOpenOther(!openOther)} className='flex justify-center items-center space-x-2'>
                        <p className='font-semibold text-[14px]'>Other</p>
                        {
                            openOther ? <img src="/Assets/OpenArrow.png" alt="arrow" className='w-[10px]' /> : <img src="/Assets/NotOpenArrow.png" alt="arrow" className='w-[5px]' />
                        }
                    </div>
                    {
                        openOther ? (
                            <div className='flex flex-col items-center space-y-1'>
                                <Link to={'/#'}><p className='text-[12px] font-medium'>Make Appointment</p></Link>
                                <Link to={'/urgentcare'}><p className='text-[12px] font-medium'>Emergency Call</p></Link>
                                <Link to={'/'}><p className='text-[12px] font-medium'>Testimonials</p></Link>
                            </div>
                        ) : null
                    }
                    <div onClick={() => setOpenQuick(!openQuick)} className='flex justify-center items-center space-x-2'>
                        <p className='font-semibold text-[14px]'>Quick Links</p>
                        {
                            openQuick ? <img src="/Assets/OpenArrow.png" alt="arrow" className='w-[10px]' /> : <img src="/Assets/NotOpenArrow.png" alt="arrow" className='w-[5px]' />
                        }
                    </div>
                    {
                        openQuick ? (
                            <div className='flex flex-col items-center space-y-1'>
                                <Link to={'/pricing'}><p className='text-[12px] font-medium'>Pricing</p></Link>
                                <Link to={'/doctors'}><p className='text-[12px] font-medium'>Doctors</p></Link>
                                <Link to={'/hospitals'}><p className='text-[12px] font-medium'>Services</p></Link>
                                <Link to={'/'}><p className='text-[12px] font-medium'>Testimonials</p></Link>
                                <Link to={'/'}><p className='text-[12px] font-medium'>FAQs</p></Link>
                            </div>
                        ) : null
                    }
                    <div onClick={() => setOpenLink(!openLink)} className='flex justify-center items-center space-x-2'>
                        <p className='font-semibold text-[14px]'>Links</p>
                        {
                            openLink ? <img src="/Assets/OpenArrow.png" alt="arrow" className='w-[10px]' /> : <img src="/Assets/NotOpenArrow.png" alt="arrow" className='w-[5px]' />
                        }
                    </div>
                    {
                        openLink ? (
                            <div className='flex flex-col items-center space-y-1'>
                                <Link to={'/blogs'}><p className='text-[12px] font-medium'>Blogs</p></Link>
                                <Link to={'/privacy'}><p className='text-[12px] font-medium'>Privacy Policy</p></Link>
                                <Link to={'/terms'}><p className='text-[12px] font-medium'>Terms and Conditions</p></Link>
                            </div>
                        ) : null
                    }
                </div> */}

          {/* <div className='py-[20px] flex flex-row items-center space-x-2 text-white'>
                    <div onClick={() => setOpenOther(!openOther)} className='flex justify-center items-center space-x-2'>
                        <p className='font-semibold text-[14px]'>Other</p>
                        {
                            openOther ? <img src="/Assets/OpenArrow.png" alt="arrow" className='w-[10px]' /> : <img src="/Assets/NotOpenArrow.png" alt="arrow" className='w-[5px]' />
                        }
                    </div>
                    {
                        openOther ? (
                            <div className='flex flex-col items-center space-y-1'>
                                <Link to={'/#'}><p className='text-[12px] font-medium'>Make Appointment</p></Link>
                                <Link to={'/urgentcare'}><p className='text-[12px] font-medium'>Emergency Call</p></Link>
                                <Link to={'/'}><p className='text-[12px] font-medium'>Testimonials</p></Link>
                            </div>
                        ) : null
                    }
                    <div onClick={() => setOpenQuick(!openQuick)} className='flex justify-center items-center space-x-2'>
                        <p className='font-semibold text-[14px]'>Quick Links</p>
                        {
                            openQuick ? <img src="/Assets/OpenArrow.png" alt="arrow" className='w-[10px]' /> : <img src="/Assets/NotOpenArrow.png" alt="arrow" className='w-[5px]' />
                        }
                    </div>
                    {
                        openQuick ? (
                            <div className='flex flex-col items-center space-y-1'>
                                <Link to={'/pricing'}><p className='text-[12px] font-medium'>Pricing</p></Link>
                                <Link to={'/doctors'}><p className='text-[12px] font-medium'>Doctors</p></Link>
                                <Link to={'/hospitals'}><p className='text-[12px] font-medium'>Services</p></Link>
                                <Link to={'/'}><p className='text-[12px] font-medium'>Testimonials</p></Link>
                                <Link to={'/'}><p className='text-[12px] font-medium'>FAQs</p></Link>
                            </div>
                        ) : null
                    }
                    <div onClick={() => setOpenLink(!openLink)} className='flex justify-center items-center space-x-2'>
                        <p className='font-semibold text-[14px]'>Links</p>
                        {
                            openLink ? <img src="/Assets/OpenArrow.png" alt="arrow" className='w-[10px]' /> : <img src="/Assets/NotOpenArrow.png" alt="arrow" className='w-[5px]' />
                        }
                    </div>
                    {
                        openLink ? (
                            <div className='flex flex-col items-center space-y-1'>
                                <Link to={'/blogs'}><p className='text-[12px] font-medium'>Blogs</p></Link>
                                <Link to={'/privacy'}><p className='text-[12px] font-medium'>Privacy Policy</p></Link>
                                <Link to={'/terms'}><p className='text-[12px] font-medium'>Terms and Conditions</p></Link>
                            </div>
                        ) : null
                    }
                </div> */}

          <div className="py-5 w-full text-white">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
              {/* Left Group: Other & Menu */}
              <div className="flex flex-col space-y-4 sm:space-y-6 sm:w-1/2">
                {/* Other Section */}
                <div>
                  <div
                    onClick={() =>
                      setOpenSection(openSection === "Other" ? null : "Other")
                    }
                    className="flex justify-between items-center cursor-pointer"
                  >
                    <p className="font-semibold text-sm">Other</p>
                    <img
                      src={
                        openSection === "Other"
                          ? "/Assets/OpenArrow.png"
                          : "/Assets/NotOpenArrow.png"
                      }
                      alt="arrow"
                      className="w-2 ml-2"
                    />
                  </div>
                  {openSection === "Other" && (
                    <div className="mt-2 flex flex-col space-y-1 ml-2">
                      <Link to="https://user.dooper.in/signup">
                        <p className="text-xs font-medium">Make Appointment</p>
                      </Link>
                      <Link to="/urgentcare">
                        <p className="text-xs font-medium">Emergency Call</p>
                      </Link>
                      <Link
                        to="/"
                        onClick={() => handleNavigation("testimonials2")}
                      >
                        <p className="text-xs font-medium">Testimonials</p>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Menu Section */}
                <div>
                  <div
                    onClick={() =>
                      setOpenSection(openSection === "Menu" ? null : "Menu")
                    }
                    className="flex justify-between items-center cursor-pointer"
                  >
                    <p className="font-semibold text-sm">Menu</p>
                    <img
                      src={
                        openSection === "Menu"
                          ? "/Assets/OpenArrow.png"
                          : "/Assets/NotOpenArrow.png"
                      }
                      alt="arrow"
                      className="w-2 ml-2"
                    />
                  </div>
                  {openSection === "Menu" && (
                    <ul className="mt-2 ml-8 flex flex-col space-y-1 text-xs font-medium">
                      <Link to="/">
                        <li>Home</li>
                      </Link>
                      <Link to="/urgentcare">
                        <li>Urgent Care</li>
                      </Link>
                      <Link to="/labs">
                        <li>Health Checkup</li>
                      </Link>
                      <Link to="/healthconcerns">
                        <li>Health Concerns</li>
                      </Link>
                      <Link to="/">
                        <li>How it Works</li>
                      </Link>
                      <Link to="/about">
                        <li>About Us</li>
                      </Link>
                      <Link to="/contact">
                        <li>Contact Us</li>
                      </Link>
                      <Link to="/">
                        <li>Join Us</li>
                      </Link>
                    </ul>
                  )}
                </div>
              </div>

              {/* Right Group: Quick Links & Links */}
              <div className="flex flex-col space-y-4 sm:space-y-6 sm:w-1/2">
                {/* Quick Links Section */}
                <div>
                  <div
                    onClick={() =>
                      setOpenSection(
                        openSection === "Quick Links" ? null : "Quick Links"
                      )
                    }
                    className="flex justify-between items-center cursor-pointer"
                  >
                    <p className="font-semibold text-sm">Quick Links</p>
                    <img
                      src={
                        openSection === "Quick Links"
                          ? "/Assets/OpenArrow.png"
                          : "/Assets/NotOpenArrow.png"
                      }
                      alt="arrow"
                      className="w-2 ml-2"
                    />
                  </div>
                  {openSection === "Quick Links" && (
                    <div className="mt-2 ml-8 flex flex-col space-y-1 text-xs font-medium">
                      <Link to="/pricing">
                        <p>Pricing</p>
                      </Link>
                      <Link to="/doctors">
                        <p>Doctors</p>
                      </Link>
                      <Link to="/" onClick={() => handleNavigation("services")}>
                        <p>Services</p>
                      </Link>
                      <Link
                        to="/"
                        onClick={() => handleNavigation("testimonials2")}
                      >
                        <p>Testimonials</p>
                      </Link>
                      <Link to="/" onClick={() => handleNavigation("faq2")}>
                        <p>FAQs</p>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Links Section */}
                <div>
                  <div
                    onClick={() =>
                      setOpenSection(openSection === "Links" ? null : "Links")
                    }
                    className="flex justify-between items-center cursor-pointer"
                  >
                    <p className="font-semibold text-sm">Links</p>
                    <img
                      src={
                        openSection === "Links"
                          ? "/Assets/OpenArrow.png"
                          : "/Assets/NotOpenArrow.png"
                      }
                      alt="arrow"
                      className="w-2 ml-2"
                    />
                  </div>
                  {openSection === "Links" && (
                    <div className="mt-2 ml-8 flex flex-col space-y-1 text-xs font-medium">
                      <Link to="/blogs">
                        <p>Blogs</p>
                      </Link>
                      <Link to="/privacy">
                        <p>Privacy Policy</p>
                      </Link>
                      <Link to="/terms">
                        <p>Terms and Conditions</p>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="text-white flex items-center justify-center space-x-3">
            <p className="font-semibold text-[16px]">Connect with us</p>
            <div className="flex justify-between space-x-4">
              <a href="https://www.instagram.com/dooperhealth/">
                <img
                  src="/Assets/InstagramIconWhite.png"
                  alt="instagram Icon"
                  className="w-[35px]"
                />
              </a>
              <a href="https://www.facebook.com/Dooperhealth/">
                <img
                  src="/Assets/FacebookIconWhite.png"
                  alt="facebook Icon"
                  className="w-[35px]"
                />
              </a>
              <a href="https://www.linkedin.com/company/dooperhealth/">
                <img
                  src="/Assets/LinkedinIconWhite.png"
                  alt="linkedin Icon"
                  className="w-[35px]"
                />
              </a>
            </div>
          </div>
        </div>

        {/* <div className="bg-[#B60336] py-[10px] px-[20px] flex justify-center mt-[1px]">
          <p className="text-center text-white text-[12px] font-medium">
            Copyright © 2023 | All rights reserved by dooper
          </p>
        </div>
         */}

        <div className="bg-[#B60336] py-[10px] px-[20px] flex justify-center mt-[1px]">
          <p className="text-center text-white text-[12px] font-medium">
            Copyright © {currentYear} | All rights reserved by dooper
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
