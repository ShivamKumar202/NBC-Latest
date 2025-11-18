"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getUserInfoFromToken, ROLES } from "@/constants";
import { logoutUser } from "@/Slice/authLogin";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";

const Header = () => {
  const [user, setUser] = useState(null);
  const [isNavVisible, setIsNavVisible] = useState(false);
  const [showCommunity, setShowCommunity] = useState(false);
  const [showMedia, setShowMedia] = useState(false);
  const [showDiscover, setShowDiscover] = useState(false);
  const [showUserWidget, setShowUserWidget] = useState(false);

  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector('.header-sticky');
      if (window.scrollY > 10) {
        header?.classList.add('active');
      } else {
        header?.classList.remove('active');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const userInfo = getUserInfoFromToken();
    if (userInfo) setUser(userInfo);
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser(router));
    setUser(null);
  };

  const updateProfileFromStorage = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    setUser(user);
  };

  useEffect(() => {
    updateProfileFromStorage();
    window.addEventListener("storage", updateProfileFromStorage);
    return () => window.removeEventListener("storage", updateProfileFromStorage);
  }, []);

  const toggleNav = () => setIsNavVisible(!isNavVisible);
  const toggleCommunity = () => setShowCommunity(!showCommunity);
  const toggleMedia = () => setShowMedia(!showMedia);
  const toggleDiscover = () => setShowDiscover(!showDiscover);
  const mobiletoggleNav = () => setIsNavVisible(false);
  const toggleUserWidget = () => setShowUserWidget(!showUserWidget);

  return (
    <header className="main-header">
      <div className="header-sticky">
        <nav className="navbar navbar-expand-lg d-none d-lg-flex">
          <div className="container">
            <Link href="/" className="navbar-brand">
              <Image
                src="/images/NBC-Logo.png"
                alt="Logo"
                width={180}
                height={87.31}
                priority
              />
            </Link>

            <div className="collapse navbar-collapse main-menu">
              <div className="nav-menu-wrapper">
                <ul className="navbar-nav mr-auto" id="menu">
                  <li className="nav-item">
                    <Link href="/" className="nav-link">Home</Link>
                  </li>
                  <li className="nav-item submenu">
                    <a className="nav-link">Community Members</a>
                    <ul>
                      <li><Link href="/communitymembers/volunteers" className="nav-link">Volunteers</Link></li>
                      <li><Link href="/communitymembers/donors" className="nav-link">Blood Donors</Link></li>
                      <li><Link href="/communitymembers/nbc-members" className="nav-link">NBC Members</Link></li>
                      <li><Link href="/communitymembers/nangal-heros" className="nav-link">Nangal Heroes</Link></li>
                      <li><Link href="/communitymembers/become-volunteer" className="nav-link">Become a Volunteer</Link></li>
                      <li><Link href="/communitymembers/become-donor" className="nav-link">Become a Blood Donor</Link></li>
                      <li><Link href="/communitymembers/become-nbc-member" className="nav-link">Become an NBC Member</Link></li>
                    </ul>
                  </li>
                  <li className="nav-item submenu">
                    <a className="nav-link">Media & Events</a>
                    <ul>
                      <li><Link href="/mediaevents/events" className="nav-link">Events</Link></li>
                      <li><Link href="/mediaevents/blogs" className="nav-link">Blogs</Link></li>
                      <li><Link href="/mediaevents/news" className="nav-link">News</Link></li>
                      <li><Link href="/mediaevents/gallery" className="nav-link">Gallery</Link></li>
                    </ul>
                  </li>
                  <li className="nav-item submenu">
                    <a className="nav-link">Discover Us</a>
                    <ul>
                      <li><Link href="/discoverus/whoweare" className="nav-link">Who We Are</Link></li>
                      <li><Link href="/discoverus/team" className="nav-link">Our Team</Link></li>
                      <li><Link href="/contact" className="nav-link">Contact Us</Link></li>
                    </ul>
                  </li>
                  {!user ? (
                    <li className="nav-item">
                      <Link href="/auth/signin" className="nav-link">Sign in</Link>
                    </li>
                  ) : (
                    <li className="nav-item submenu user-dropdown">
                      <a className="nav-link d-flex align-items-center gap-2">
                        <Image
                          src={user?.userProfile || "/images/Generic-img.png"}
                          alt="user"
                          width={40}
                          height={40}
                          className="user_profile_image"
                        />
                      </a>
                      <ul>
                        <li><Link href={user.roleName.includes(ROLES.Admin) ? "/admin" : "/user"} className="nav-link"><i className="fa-solid fa-user px-2"></i>Edit Profile</Link></li>
                        {!user.roleName.includes(ROLES.Admin) && (
                          <>
                            <li><Link href="/user/socialmedialinks" className="nav-link"><i className="fa-solid fa-users px-2"></i>Social Media</Link></li>
                            <li><Link href="/user/blogs" className="nav-link"><i className="fa-solid fa-pen px-2 pt-1"></i>Blogs</Link></li>
                            <li><Link href="/user/events" className="nav-link"><i className="fa-solid fa-list px-2 pt-1"></i>Events</Link></li>
                            <li><Link href="/user/gallery" className="nav-link"><i className="fa-solid fa-image px-2 pt-1"></i>Gallery</Link></li>
                          </>
                        )}
                        <li><Link href="/admin/password/change-password" className="nav-link"><i className="fa-solid fa-key px-2"></i>Change Password</Link></li>
                        <li><a onClick={handleLogout} className="nav-link" style={{ color: "red", cursor: "pointer" }}><i className="fa-solid fa-arrow-right-from-bracket px-2"></i>Log Out</a></li>
                      </ul>
                    </li>
                  )}
                </ul>
              </div>
              <div className="contact-now-box d-flex align-items-center gap-3">
                <Link href="/donatenow" className="cutm-con-link">Donate Now</Link>
              </div>
            </div>
          </div>
          <div className="registration-text">
            Registration No. 2025-26/33/4/29<br />
            PAN No. AAFTN0040G
          </div>
        </nav>
        <div className="slicknav_menu d-lg-none">
          <div className="d-flex align-items-center justify-content-between w-100">
            {/* Logo */}
            <Link href="/" className="navbar-brand m-0">
              <Image
                src="/images/NBC-Logo.png"
                alt="Logo"
                width={100}
                height={50}
                priority
              />
            </Link>
            <div className="text-white text-center flex-grow-1 px-2" style={{ fontSize: '11px', lineHeight: '1.2' }}>
              <div>Registration No. 2025-26/33/4/29</div>
              <div>PAN No. AAFTN0040G</div>
            </div>

            <div className="text-white" onClick={toggleNav} style={{ cursor: "pointer" }}>
              <span className="slicknav_icon">
                <span className="slicknav_icon-bar"></span>
                <span className="slicknav_icon-bar"></span>
                <span className="slicknav_icon-bar"></span>
              </span>
            </div>
          </div>
          <nav className={`slicknav_nav ${isNavVisible ? "d-block" : "d-none"}`}>
            <ul>
              <li><Link href="/" onClick={mobiletoggleNav}>Home</Link></li>

              <li className="slicknav_parent">
                <div onClick={toggleCommunity} className="slicknav_row">
                  Community Members <span className="slicknav_arrow">{showCommunity ? "-" : "+"}</span>
                </div>
                <ul style={{ display: showCommunity ? "block" : "none" }}>
                  <li><Link href="/communitymembers/volunteers" onClick={mobiletoggleNav}>Volunteers</Link></li>
                  <li><Link href="/communitymembers/donors" onClick={mobiletoggleNav}>Blood Donors</Link></li>
                  <li><Link href="/communitymembers/nbc-members" onClick={mobiletoggleNav}>NBC Members</Link></li>
                  <li><Link href="/communitymembers/nangal-heros" onClick={mobiletoggleNav}>Nangal Heroes</Link></li>
                  <li><Link href="/communitymembers/become-volunteer" onClick={mobiletoggleNav}>Become a Volunteer</Link></li>
                  <li><Link href="/communitymembers/become-donor" onClick={mobiletoggleNav}>Become a Blood Donor</Link></li>
                  <li><Link href="/communitymembers/become-nbc-member" onClick={mobiletoggleNav}>Become an NBC Member</Link></li>
                </ul>
              </li>

              <li className="slicknav_parent">
                <div onClick={toggleMedia} className="slicknav_row">
                  Media & Events <span className="slicknav_arrow">{showMedia ? "-" : "+"}</span>
                </div>
                <ul style={{ display: showMedia ? "block" : "none" }}>
                  <li><Link href="/mediaevents/events" onClick={mobiletoggleNav}>Events</Link></li>
                  <li><Link href="/mediaevents/blogs" onClick={mobiletoggleNav}>Blogs</Link></li>
                  <li><Link href="/mediaevents/news" onClick={mobiletoggleNav}>News</Link></li>
                  <li><Link href="/mediaevents/gallery" onClick={mobiletoggleNav}>Gallery</Link></li>
                </ul>
              </li>

              <li className="slicknav_parent">
                <div onClick={toggleDiscover} className="slicknav_row">
                  Discover Us <span className="slicknav_arrow">{showDiscover ? "-" : "+"}</span>
                </div>
                <ul style={{ display: showDiscover ? "block" : "none" }}>
                  <li><Link href="/discoverus/whoweare" onClick={mobiletoggleNav}>Who We Are</Link></li>
                  <li><Link href="/discoverus/team" onClick={mobiletoggleNav}>Our Team</Link></li>
                </ul>
              </li>

              <li><Link href="/contact" onClick={mobiletoggleNav}>Contact Us</Link></li>

              {!user ? (
                <li className="nav-item">
                  <Link href="/auth/signin" className="nav-link">Sign in</Link>
                </li>
              ) : (
                <li className="slicknav_parent">
                  <div onClick={toggleUserWidget} className="slicknav_row">
                    <li className="nav-item">
                      <Image
                        src={user?.userProfile || "/images/Generic-img.png"}
                        alt="user"
                        width={40}
                        height={40}
                        className="user_profile_image"
                      />
                    </li>
                  </div>
                  <ul style={{ display: showUserWidget ? "block" : "none" }}>
                    <li><Link href={user.roleName.includes(ROLES.Admin) ? "/admin" : "/user"} className="nav-link"><i className="fa-solid fa-user px-2"></i>Edit Profile</Link></li>
                    {!user.roleName.includes(ROLES.Admin) && (
                      <>
                        <li><Link href="/user/socialmedialinks" className="nav-link"><i className="fa-solid fa-users px-2" onClick={mobiletoggleNav}></i>Social Media</Link></li>
                        <li><Link href="/user/blogs" className="nav-link"><i className="fa-solid fa-pen px-2 pt-1" onClick={mobiletoggleNav}></i>Blogs</Link></li>
                        <li><Link href="/user/events" className="nav-link"><i className="fa-solid fa-list px-2 pt-1" onClick={mobiletoggleNav}></i>Events</Link></li>
                        <li><Link href="/user/gallery" className="nav-link"><i className="fa-solid fa-image px-2 pt-1" onClick={mobiletoggleNav}></i>Gallery</Link></li>
                      </>
                    )}
                    <li><Link href="/admin/password/change-password" className="nav-link"><i className="fa-solid fa-key px-2"></i>Change Password</Link></li>
                    <li><a onClick={handleLogout} className="nav-link" style={{ color: "red", cursor: "pointer" }}><i className="fa-solid fa-arrow-right-from-bracket px-2"></i>Log Out</a></li>
                  </ul>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header >
  );
};

export default Header;
