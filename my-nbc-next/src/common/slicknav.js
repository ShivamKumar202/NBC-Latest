'use client';

import { useEffect } from 'react';
import $ from 'jquery';
import '../assets/css/slicknav.min.css';
import '../lib/slicknav.js'; 

export default function SlickNav() {
  useEffect(() => {
    $(function () {
      $('#main-menu').slicknav({
        label: 'MENU',
        prependTo: '.mobile-nav' 
      });
    });
  }, []);

  return null;
}
