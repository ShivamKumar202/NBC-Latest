'use client'
import Loader from "@/common/Loader";
import { useSelector } from "react-redux";

const DonateNowPage = () => {

    const { isLoading } = useSelector((state) => state.contact);

    return (
        <>
            <div id="header"></div>

            {/* PAGE HEADER */}
            <div className="page-header parallaxie">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-12">
                            <div className="page-header-box mb-4">
                                <h1 className="text-anime-style-2" data-cursor="-opaque">
                                    <span>Donate</span> Now
                                </h1>
                                <nav className="wow fadeInUp mt-3">
                                    <ol className="breadcrumb">
                                        <li className="breadcrumb-item"><a href="/">home</a></li>
                                        <li className="breadcrumb-item active" aria-current="page">donate</li>
                                    </ol>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* DONATION SECTION */}
            <div className="contact-form-section" style={{ padding: "70px 0" }}>
                <div className="container">

                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="contact-form-box p-5" style={{ borderRadius: "10px" }}>

                                {/* SECTION TITLE */}
                                <div className="section-title text-center mb-5">
                                    <h3 className="wow fadeInUp mb-2">support our mission</h3>
                                    <h2
                                        className="text-anime-style-2"
                                        data-cursor="-opaque"
                                        style={{ marginTop: "20px" }}
                                    >
                                        Donate to NBC Trust
                                    </h2>
                                </div>

                                {isLoading ? <Loader /> : (
                                    <div className="contact-form wow fadeInUp">

                                        <p className="text-center mb-4" style={{ lineHeight: "1.8" }}>
                                            Join us in empowering <strong>100+ villages</strong> around Nangal through
                                            sports activities, cycling, health awareness, youth development, and
                                            community service.
                                        </p>

                                        <p className="text-center mb-5" style={{ lineHeight: "1.8" }}>
                                            Your contribution helps us organize community events, blood donation
                                            camps, clean environment drives, cycling festivals, and youth sports
                                            festivals.
                                        </p>

                                        <h4 className="mt-5 mb-3">How to Contribute?</h4>
                                        <ul style={{ lineHeight: "2" }}>
                                            <li>Write to us at: <strong>info@nangalbycycle.com</strong></li>
                                            <li>
                                                Request our official donation details — verified under
                                                <strong> Nangal by Cycle Trust</strong> (Registration No.
                                                <strong> 2025-26/33/4/29</strong> / PAN <strong>AAFTN0040G</strong>).
                                            </li>
                                            <li>Receive a secure donation link or verified bank details from our trust team.</li>
                                            <li><strong>Official receipts</strong> will be issued for all verified donations.</li>
                                        </ul>

                                        <h4 className="mt-5 mb-3">NBC Transparency Promise</h4>
                                        <p className="mb-5" style={{ lineHeight: "1.8" }}>
                                            NBC operates as a registered charitable trust with all donations fully
                                            accounted for, audited annually, and used solely for public welfare programs.
                                            <br /><strong>We do not accept cash donations.</strong>
                                        </p>

                                        <h4 className="mt-5 mb-3">Our Trust Account Details</h4>

                                        <div
                                            className="donation-box mb-4"
                                            style={{
                                                padding: "20px 25px",
                                                background: "#f8f9fa",
                                                borderRadius: "8px",
                                                border: "1px solid #e1e1e1",
                                                lineHeight: "1.6",
                                            }}
                                        >
                                            <p style={{ marginBottom: "8px" }}>
                                                <strong style={{ width: "150px", display: "inline-block" }}>Account Name:</strong>
                                                NANGAL BY CYCLE TRUST
                                            </p>

                                            <p style={{ marginBottom: "8px" }}>
                                                <strong style={{ width: "150px", display: "inline-block" }}>Account Number:</strong>
                                                44551624616
                                            </p>

                                            <p style={{ marginBottom: "8px" }}>
                                                <strong style={{ width: "150px", display: "inline-block" }}>IFSC Code:</strong>
                                                SBIN0050382
                                            </p>

                                            <p style={{ marginBottom: "8px" }}>
                                                <strong style={{ width: "150px", display: "inline-block" }}>SWIFT Code:</strong>
                                                <b></b>SBININBB282
                                            </p>

                                            <p style={{ marginBottom: "0" }}>
                                                <strong style={{ width: "150px", display: "inline-block" }}>Bank:</strong>
                                                State Bank of India, Nangal Branch
                                            </p>
                                        </div>


                                        <p className="mt-4 text-center" style={{ lineHeight: "1.8", marginTop: "50px" }}>
                                            Together, let’s keep Nangal and its <strong>100+ villages</strong> moving —
                                            with purpose, health, and hope.
                                        </p>

                                    </div>
                                )}

                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div id="footer"></div>
        </>
    );
};

export default DonateNowPage;
