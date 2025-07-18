'use client';

import { logoutUser } from '@/Slice/authLogin';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Dropdown, Navbar, Container } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { getUserInfoFromToken, ROLES } from '@/constants';

const AdminHeader = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const userInfo = getUserInfoFromToken();
    if (userInfo) setUser(userInfo);
  }, []);

  const [isNavVisible, setIsNavVisible] = useState(false);
  const [showCommunity, setShowCommunity] = useState(false);
  const [showMedia, setShowMedia] = useState(false);
  const [showDiscover, setShowDiscover] = useState(false);
  const [showUserWidget, setShowUserWidget] = useState(false);

  const toggleNav = () => setIsNavVisible(!isNavVisible);
  const toggleCommunity = () => setShowCommunity(!showCommunity);
  const toggleMedia = () => setShowMedia(!showMedia);
  const toggleDiscover = () => setShowDiscover(!showDiscover);
  const mobiletoggleNav = () => setIsNavVisible(false);
  const toggleUserWidget = () => setShowUserWidget(!showUserWidget);

  const handleLogOutClick = () => {
    dispatch(logoutUser(router));
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="sm" sticky="top" className="py-2" style={{ zIndex: 1000 }}>
        <Container fluid>
          <button className="btn d-sm-none" onClick={toggleNav}>
            <i className="h4 text-white fa-solid fa-bars"></i>
          </button>

          <Link href="/" className="navbar-brand">
            <Image src="/images/unbound-logo.png" alt="logo" width={200} height={52} />
          </Link>

          <div className="d-none d-sm-block ms-auto">
            <Dropdown>
              <Dropdown.Toggle variant="primary" id="dropdownBasic">
                Admin
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item as="span">
                  <Link href="/admin" className="text-black text-decoration-none">
                    <i className="fas fa-user"></i> Profile
                  </Link>
                </Dropdown.Item>
                <Dropdown.Item as="span">
                  <Link href="/admin/password/change-password" className="text-black text-decoration-none">
                    <i className="fas fa-screwdriver-wrench"></i> Setting
                  </Link>
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogOutClick} as="button" className="text-danger">
                  <i className="fas fa-arrow-right-from-bracket"></i> Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Container>
      </Navbar>

      {/* <div className="slicknav_menu"> */}
        <nav className={`slicknav_nav a ${isNavVisible ? "d-block" : "d-none"}`}>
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
                  <li><a onClick={handleLogOutClick} className="nav-link" style={{ color: "red", cursor: "pointer" }}><i className="fa-solid fa-arrow-right-from-bracket px-2"></i>Log Out</a></li>
                </ul>
              </li>
            )}
          </ul>
        </nav>
      {/* </div> */}
    </>
  );
};

export default AdminHeader;
