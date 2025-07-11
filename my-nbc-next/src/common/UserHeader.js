"use client";

import React, { useEffect, useState } from 'react'
import { Dropdown } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import Link from 'next/link';
import { getUserInfoFromToken } from '@/constants';
import { logoutUser } from '@/Slice/authLogin';
import TranslateComponent from './TranslateComponent';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { useRouter } from "next/navigation";

const UserHeader = ({ mobiletoggleNav }) => {
    const dispatch = useDispatch();
    const router = useRouter();
    const pathname = usePathname();
    const [isNavVisible, setIsNavVisible] = useState(false);
    const toggleNav = () => setIsNavVisible(!isNavVisible);
    const handleLogout = () => dispatch(logoutUser(router));

    const [showCommunity, setShowCommunity] = useState(false);
    const [showMedia, setShowMedia] = useState(false);
    const [showDiscover, setShowDiscover] = useState(false);

    const toggleCommunity = () => setShowCommunity(!showCommunity);
    const toggleMedia = () => setShowMedia(!showMedia);
    const toggleDiscover = () => setShowDiscover(!showDiscover);

    const [user, setUser] = useState("");

    useEffect(() => {
        const userInfo = getUserInfoFromToken();
        if (userInfo) setUser(userInfo);
    }, []);

    console.log(user)
    const role = user?.roleName

    const hasSkilledPersonRole = Array.isArray(role) ? role.includes('skilled person') : role === 'skilled person';

    const isActive = (path) => pathname === path ? 'current-menu-item' : '';

    const updateProfileFromStorage = () => {
        const user = JSON.parse(localStorage.getItem('user'));
        setUser(user);
    };

    useEffect(() => {
        updateProfileFromStorage();
        window.addEventListener('storage', updateProfileFromStorage);
        return () => window.removeEventListener('storage', updateProfileFromStorage);
    }, []);

    return (
        <>
            <header id="masthead" className="container-fluid site-header position-relative site-header-transparent" style={{ background: "#121213" }}>
                <TranslateComponent />
                <div className="bottom-header">
                    <div className="container d-flex justify-content-between align-items-center">
                        <div className="site-identity">
                            <h1 className="site-title">
                                <Link href="/">
                                    <Image className="white-logo" src='/images/unbound-logo.png' alt="logo" width={200} height={52} />
                                </Link>
                            </h1>
                        </div>
                        <div className="main-navigation">
                            <nav id="navigation" className="navigation d-none d-lg-inline-block">
                                <ul>
                                    <li>
                                        <Link className="nav-link" href="/" >
                                            Home
                                        </Link>
                                    </li>

                                    <li className="menu-item-has-children">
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

                                    <li className="menu-item-has-children">
                                        <a className="nav-link">Media & Events</a>
                                        <ul>
                                            <li><Link href="/mediaevents/events" className="nav-link">Events</Link></li>
                                            <li><Link href="/mediaevents/blogs" className="nav-link">Blogs</Link></li>
                                            <li><Link href="/mediaevents/news" className="nav-link">News</Link></li>
                                            <li><Link href="/mediaevents/gallery" className="nav-link">Gallery</Link></li>
                                        </ul>
                                    </li>

                                    <li className="menu-item-has-children">
                                        <a className="nav-link">Discover Us</a>
                                        <ul>
                                            <li><Link href="/discoverus/whoweare" className="nav-link">Who We Are</Link></li>
                                            <li><Link href="/discoverus/team" className="nav-link">Our Team</Link></li>
                                        </ul>
                                    </li>
                                </ul>
                            </nav>
                        </div>

                        <div className="header-btn d-inline-block">
                            <Link href="/contact" className="button-round">Contact Us</Link>
                        </div>

                        <Dropdown align="end">
                            <Dropdown.Toggle id="dropdown-basic" className="btn-dark">
                                <Image
                                    src={user?.userProfile || '/images/Generic-img.png'}
                                    alt="profile"
                                    width={40}
                                    height={40}
                                    className="user_profile_image"
                                />
                            </Dropdown.Toggle>

                            <Dropdown.Menu
                                style={{
                                    minWidth: '220px',
                                    border: 'none',
                                    borderRadius: '10px',
                                    marginTop: '10px',
                                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                                    padding: '0',
                                    overflow: 'hidden',
                                }}
                            >
                                <Dropdown.Item as="div" style={{ padding: 0 }}>
                                    <Link
                                        href="/user"
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            padding: '10px 15px',
                                            textDecoration: 'none',
                                            color: '#212529',
                                        }}
                                    >
                                        <i className="fa-solid fa-user" style={{ width: '18px', textAlign: 'center' }}></i> Edit Profile
                                    </Link>
                                </Dropdown.Item>

                                <Dropdown.Item as="div" style={{ padding: 0 }}>
                                    <Link
                                        href="/user/socialmedialinks"
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            padding: '10px 15px',
                                            textDecoration: 'none',
                                            color: '#212529',
                                        }}
                                    >
                                        <i className="fa-solid fa-users" style={{ width: '18px', textAlign: 'center' }}></i> Social Media
                                    </Link>
                                </Dropdown.Item>

                                {hasSkilledPersonRole && (
                                    <Dropdown.Item as="div" style={{ padding: 0 }}>
                                        <Link
                                            href="/member/my/specializedskill"
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px',
                                                padding: '10px 15px',
                                                textDecoration: 'none',
                                                color: '#212529',
                                            }}
                                        >
                                            <i className="fa-solid fa-lightbulb" style={{ width: '18px', textAlign: 'center' }}></i> Specialized Skill
                                        </Link>
                                    </Dropdown.Item>
                                )}

                                <Dropdown.Item as="div" style={{ padding: 0 }}>
                                    <Link
                                        href="/user/password/change-password"
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            padding: '10px 15px',
                                            textDecoration: 'none',
                                            color: '#212529',
                                        }}
                                    >
                                        <i className="fa-solid fa-key" style={{ width: '18px', textAlign: 'center' }}></i> Change Password
                                    </Link>
                                </Dropdown.Item>

                                <div
                                    style={{
                                        height: '1px',
                                        backgroundColor: '#e9ecef',
                                        margin: '5px 0',
                                    }}
                                />

                                <Dropdown.Item
                                    onClick={handleLogout}
                                    style={{
                                        color: 'red',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        padding: '10px 15px',
                                    }}
                                >
                                    <i className="fa-solid fa-arrow-right-from-bracket" style={{ width: '18px', textAlign: 'center' }}></i> Log Out
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </header>
        </>
    )
}

export default UserHeader;