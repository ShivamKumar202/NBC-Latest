import React from 'react';
import './globals.css';
import { Providers } from '../../providers';
import AdminHeader from '@/common/AdminHeader';
import AdminSideBar from '@/common/AdminSideBar';
import "react-phone-input-2/lib/style.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'react-datepicker/dist/react-datepicker.css';
import "quill/dist/quill.core.css";
import { Toaster } from "react-hot-toast";
import AuthGuard from '@/common/AuthGuard';
import "react-confirm-alert/src/react-confirm-alert.css";

export const metadata = {
  manifest: "/manifest.json",
  title: "Admin | My NBC App",
  description: "Admin panel of My NBC App",
};

export default function AdminLayout({ children }) {
<<<<<<< HEAD

=======
>>>>>>> 8da67665cde6b6cd47630eb93f6817f61ccbb7c5
  return (
    <html lang="en">
      <body>
        <Providers>
          <AuthGuard allowedRoles={['admin']}>
            <AdminHeader />
            <div className="container-fluid" id="main">
              <div className="row">
                <AdminSideBar />
                <div className="col-md-9 col-lg-9 col-12 admin_container col main admin_layout">
                  {children}
                  <Toaster position="top-right" reverseOrder={false} />
                  <footer className="container-fluid">
                    <p className="text-right small">©2024-2025 Company</p>
                  </footer>
                </div>
              </div>
            </div>
          </AuthGuard>
        </Providers>
      </body>
    </html>
  );
}
