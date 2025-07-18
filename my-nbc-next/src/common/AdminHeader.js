'use client';

import { logoutUser } from '@/Slice/authLogin';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Dropdown, Navbar, Container } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { getUserInfoFromToken, ROLES } from '@/constants';
import { TbLogs } from 'react-icons/tb';

const navItems = [
  { href: '/admin/blooddonor/donorlist', icon: 'fa-solid fa-list', label: 'Donor List' },
  { href: '/admin/bloodrequirement/bloodrequirementlist', icon: 'fa-solid fa-droplet', label: 'Blood Requirement List' },
  { href: '/admin/volunteer/volunteerlist', icon: 'fa-solid fa-address-card', label: 'Volunteer list' },
  { href: '/admin/nbcmember/memberlist', icon: 'fas fa-graduation-cap', label: 'NBC Members' },
  { href: '/admin/nangalheros/nangalheroslist', icon: 'fa-sharp fa-solid fa-star-half-stroke', label: 'Nangal Heroes' },
  { href: '/admin/event/eventlist', icon: 'fa-solid fa-list', label: 'Events List' },
  { href: '/admin/event/requestedeventlist', icon: 'fa-solid fas fa-tasks', label: 'Pending Events Request' },
  { href: '/admin/event/eventparticipants', icon: 'fa-solid fas fa-users', label: 'Event Participants' },
  { href: '/admin/blog/bloglist', icon: 'fa-solid fa-pen', label: 'Blogs' },
  { href: '/admin/news/newslist', icon: 'fa-solid fa-newspaper', label: 'News' },
  { href: '/admin/gallerylist', icon: 'fa-solid fa-image', label: 'Gallery' },
  { href: '/admin/contactlist', icon: 'fa-solid fa-exchange-alt', label: 'Contact Requests' },
  { href: '/admin/faqlist', icon: 'fa-solid fa-question-circle', label: 'Faq' },
  { href: '/admin/audit-logs', reactIcon: <TbLogs />, label: 'Audit Logs' },
  { href: '/admin/feedbacklist', icon: 'fa-solid fa-comments', label: 'FeedBacks' }
];

const AdminHeader = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const userInfo = getUserInfoFromToken();
    if (userInfo) setUser(userInfo);
  }, []);

  const [isNavVisible, setIsNavVisible] = useState(false);
  const [showUserWidget, setShowUserWidget] = useState(false);

  const toggleNav = () => setIsNavVisible(!isNavVisible);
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

      <nav className={`slicknav_nav a ${isNavVisible ? "d-block" : "d-none"}`}>
        <ul>
          {navItems.map((item, idx) => (
            <li key={idx}>
              <Link
                href={item.href}
                onClick={mobiletoggleNav}
                className="nav-link d-flex align-items-center gap-2"
              >
                {item.reactIcon ? item.reactIcon : <i className={item.icon}></i>}
                {item.label}
              </Link>
            </li>
          ))}

          {user && (
            <li className="slicknav_parent">
              <div onClick={toggleUserWidget} className="slicknav_row">
                <Image
                  src={user?.userProfile || "/images/Generic-img.png"}
                  alt="user"
                  width={40}
                  height={40}
                  className="user_profile_image"
                />
              </div>
              <ul style={{ display: showUserWidget ? 'block' : 'none' }}>
                <li>
                  <Link
                    href={user.roleName.includes(ROLES.Admin) ? '/admin' : '/user'}
                    className="nav-link"
                    onClick={mobiletoggleNav}
                  >
                    <i className="fa-solid fa-user px-2"></i>Edit Profile
                  </Link>
                </li>
                {!user.roleName.includes(ROLES.Admin) && (
                  <>
                    <li>
                      <Link href="/user/socialmedialinks" className="nav-link" onClick={mobiletoggleNav}>
                        <i className="fa-solid fa-users px-2"></i>Social Media
                      </Link>
                    </li>
                    <li>
                      <Link href="/user/blogs" className="nav-link" onClick={mobiletoggleNav}>
                        <i className="fa-solid fa-pen px-2 pt-1"></i>Blogs
                      </Link>
                    </li>
                    <li>
                      <Link href="/user/events" className="nav-link" onClick={mobiletoggleNav}>
                        <i className="fa-solid fa-list px-2 pt-1"></i>Events
                      </Link>
                    </li>
                    <li>
                      <Link href="/user/gallery" className="nav-link" onClick={mobiletoggleNav}>
                        <i className="fa-solid fa-image px-2 pt-1"></i>Gallery
                      </Link>
                    </li>
                  </>
                )}
                <li>
                  <Link href="/admin/password/change-password" className="nav-link" onClick={mobiletoggleNav}>
                    <i className="fa-solid fa-key px-2"></i>Change Password
                  </Link>
                </li>
                <li>
                  <a onClick={handleLogOutClick} className="nav-link" style={{ color: 'red', cursor: 'pointer' }}>
                    <i className="fa-solid fa-arrow-right-from-bracket px-2"></i>Log Out
                  </a>
                </li>
              </ul>
            </li>
          )}
        </ul>
      </nav>
    </>
  );
};

export default AdminHeader;
