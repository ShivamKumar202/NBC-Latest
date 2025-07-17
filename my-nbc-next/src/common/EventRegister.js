'use client';
import React from 'react';
import { numberToString } from '@/constants/utils';
import Link from 'next/link';

const EventRegister = ({ eventId, isExpired, categoryId, onNotLoggedIn }) => {
  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem("user")) : null;

  const handleClick = (e) => {
    e.preventDefault();

    if (isExpired || categoryId !== 31) return;

    if (user) {
      window.location.href = `/event/participation/${numberToString(eventId)}`;
    } else {
      if (typeof onNotLoggedIn === 'function') {
        onNotLoggedIn(eventId);
      } else {
        window.location.href = `/auth/login?event=${numberToString(eventId)}`;
      }
    }
  };

  if (isExpired || categoryId !== 31) return null;

  return (
    <Link href="" className="ul-btn" onClick={handleClick}>
      <i className="fas fa-angle-double-right"></i> Register
    </Link>
  );
};

export default EventRegister;
