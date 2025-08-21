"use client"

import Loader from '@/common/Loader';
import { emailrgx } from '@/constants';
import { stringToNumber } from '@/constants/utils';
import { getEvent } from '@/Slice/events';
import { addGuestUser } from '@/Slice/guestUser';
import { yupResolver } from '@hookform/resolvers/yup';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form';
import PhoneInput from 'react-phone-input-2';
import { useDispatch, useSelector } from 'react-redux';
import * as yup from "yup";

const EventParticipationForm = () => {

    const [previewUrl, setPreviewUrl] = useState("");
    const [uploadedFile, setUploadedFile] = useState(null);
    const dispatch = useDispatch();
    const { id } = useParams();
    const intID = stringToNumber(id);

    useEffect(() => {
        dispatch(getEvent(intID));
    }, [intID, dispatch]);

    const { event, isLoading } = useSelector((state) => state.event);

    const { isLoading: addloading } = useSelector((state) => state.GuestUser);

    const schema = yup
        .object({
            name: yup.string().required("Name is required").trim(),
            email: yup
                .string()
                .required("Email is required")
                .matches(emailrgx, "Invalid Email")
                .trim(),
            contact: yup.string().required("Phone Number is required").max(12).min(10),
            upload: yup
                .mixed()
                .test(
                    "Profile photo is required",
                    function (value) {
                        if (event?.requireUpload === 1 && !value) {
                            return false;
                        }
                        return true;
                    }
                )
                .test("fileType", "Invalid file type", (value) => {
                    if (!value) return true;
                    return ["image/jpeg", "image/png", "image/jpg", "application/pdf"].includes(value?.type);
                }),
        });

    const {
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const router = useRouter();

    const onSubmit = (data) => {
        const formData = new FormData();
        formData.append("name", data?.name);
        formData.append("email", data?.email.toLowerCase());
        formData.append("contact", data?.contact);
        formData.append("event", intID);
        // formData.append("upload", data?.upload)
        dispatch(addGuestUser(formData, reset, router));
        setPreviewUrl("")
    };

    return (
        <>
            <div className="page-header parallaxie">
                <div className="container">
                    <div className="row items-center">
                        <div className="col-lg-12">
                            <div className="page-header-box">
                                <h1 className="text-anime-style-2" data-cursor="-opaque">
                                    {event?.title}
                                </h1>
                                <nav className="wow fadeInUp">
                                    <ol className="breadcrumb">
                                        <li className="breadcrumb-item">
                                            <Link href="/">home</Link>
                                        </li>
                                        <li className="breadcrumb-item active" aria-current="page">
                                            <Link href="/events">event</Link>
                                        </li>
                                    </ol>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isLoading || addloading ? (
                <Loader />
            ) : (
                <div className="container">
                    <div className="row pt-5 pb-5">
                        <div className="col-lg-8 offset-lg-2">
                            <div className="volunteer-contact-form">
                                <form
                                    onSubmit={handleSubmit(onSubmit)}
                                    className="volunteer-form"
                                >
                                    <div className="row">
                                        <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
                                            <label className="text-left">
                                                Name<span style={{ color: "red" }}> *</span>
                                            </label>
                                            <Controller
                                                name="name"
                                                control={control}
                                                render={({ field: { value, onChange } }) => (
                                                    <input
                                                        className={`input_fixed_width ${errors?.name ? "valid_error" : ""
                                                            }`}
                                                        placeholder="Full Name"
                                                        type="text"
                                                        value={value}
                                                        onChange={onChange}
                                                        autoComplete="false"
                                                        data-bs-toggle="tooltip"
                                                        data-bs-placement="right"
                                                        title="As per Aadhar card or passport"
                                                    />
                                                )}
                                                defaultValue=""
                                            />
                                            {errors?.name && (
                                                <div style={{ color: "red" }} className="text-left">
                                                    {errors?.name?.message}
                                                </div>
                                            )}
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
                                            <label className="text-left">
                                                Registered Email <span style={{ color: "#F15B43" }}>*</span>
                                            </label>
                                            <Controller
                                                name="email"
                                                control={control}
                                                render={({ field: { value, onChange } }) => (
                                                    <input
                                                        placeholder="Email Address"
                                                        type="text"
                                                        value={value}
                                                        onChange={onChange}
                                                        className={`input_fixed_width ${errors?.email ? "valid_error" : ""
                                                            }`}
                                                    />
                                                )}
                                                defaultValue=""
                                            />
                                            {errors?.email && (
                                                <div style={{ color: "red" }} className="text-left">
                                                    {" "}
                                                    {errors?.email.message}
                                                </div>
                                            )}
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group">
                                            <label className="text-left">
                                                Phone Number{" "}
                                                <span style={{ color: "#F15B43" }}>*</span>
                                            </label>
                                            <Controller
                                                name="contact"
                                                control={control}
                                                render={({ field: { value, onChange } }) => (
                                                    <PhoneInput
                                                        className={`${errors?.contact ? "valid_error" : ""
                                                            }`}
                                                        country={"in"}
                                                        value={value}
                                                        onChange={(phone) => onChange(phone)}
                                                        style={{
                                                            border: errors?.contact
                                                                ? "1px solid red"
                                                                : "",
                                                        }}
                                                    />
                                                )}
                                                defaultValue=""
                                            />
                                            {errors?.contact && (
                                                <div style={{ color: "red" }} className="text-left">
                                                    {" "}
                                                    {errors?.contact?.message}
                                                </div>
                                            )}
                                        </div>
                                        {event?.requireUpload === 1 && (
                                            <div className="col-lg-6 col-md-6 col-sm-6 col-12 form-group form-group-file">
                                                <div className="mb-2 profile-photo-class">
                                                    Upload Picture <span style={{ color: "red" }}> *</span>
                                                </div>
                                                <label
                                                    htmlFor="upload"
                                                    className="input_fixed_width"
                                                    style={{
                                                        lineHeight: 3,
                                                        border: errors?.upload
                                                            ? "1px solid red"
                                                            : "1px solid #B8BDC9",
                                                    }}
                                                >
                                                    Upload Photo or PDF
                                                </label>
                                                <Controller
                                                    name="upload"
                                                    control={control}
                                                    render={({ field: { onChange, onBlur } }) => (
                                                        <>
                                                            <input
                                                                id="upload"
                                                                type="file"
                                                                className="file-input-class"
                                                                onBlur={onBlur}
                                                                onChange={(e) => {
                                                                    const file = e.target.files[0];
                                                                    if (file) {
                                                                        if (file.type.includes("pdf")) {
                                                                            setPreviewUrl(null);
                                                                        } else {
                                                                            setPreviewUrl(URL.createObjectURL(file));
                                                                        }
                                                                        setUploadedFile(file);
                                                                    } else {
                                                                        setPreviewUrl("");
                                                                        setUploadedFile(null);
                                                                    }
                                                                    onChange(file);
                                                                }}
                                                                accept="image/jpeg, image/jpg, image/png, application/pdf"
                                                            />

                                                            {previewUrl ? (
                                                                <img
                                                                    src={previewUrl}
                                                                    alt="Profile Preview"
                                                                    className="img-thumbnail mt-2"
                                                                    style={{ maxWidth: "150px", height: "auto" }}
                                                                />
                                                            ) : uploadedFile && uploadedFile.type === "application/pdf" ? (
                                                                <p className="mt-2">PDF uploaded: {uploadedFile.name}</p>
                                                            ) : null}
                                                        </>
                                                    )}
                                                />
                                                {errors?.upload && (
                                                    <div style={{ color: "red" }} className="text-left">
                                                        {errors?.upload?.message}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    <div className="submit-area col-lg-12 col-12">
                                        <button
                                            style={{ borderRadius: 6 }}
                                            className="button-round"
                                            type="submit"
                                        >
                                            Register
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default EventParticipationForm