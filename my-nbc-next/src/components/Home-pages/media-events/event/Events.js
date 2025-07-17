'use client';
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { getPaginatedEvents } from "@/Slice/events";
import moment from "moment";
import Loader from "@/common/Loader";
import { rewriteUrl } from "@/constants";
import { numberToString } from "@/constants/utils";

const Events = () => {
  const dispatch = useDispatch();

  const [state, setState] = useState({
    search: "",
    page: 1,
    pageSize: 9,
    showModal: false,
    selectedEventId: null,
  });

  const [localLoading, setLocalLoading] = useState(false);

  const user = typeof window !== "undefined" && JSON.parse(localStorage.getItem("user"));

  const { clientAllEvents, hasMore, isLoading } = useSelector(
    (state) => state.event
  );

  const truncateText = (text, maxLength) => {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + "...";
    }
    return text;
  };

  const formatTime = (time) => moment(time).format("hh:mm A");
  const formatDate = (day) => moment(day).format("Do");
  const formatMonth = (month) => moment(month).format("MMM");

  useEffect(() => {
    setLocalLoading(true);

    const delayDebounce = setTimeout(() => {
      dispatch(getPaginatedEvents(state.page, state.pageSize)).finally(() => {
        setLocalLoading(false);
      });
    }, 1000);

    return () => {
      clearTimeout(delayDebounce);
      setLocalLoading(false);
    };
  }, [dispatch, state.page, state.pageSize]);

  const handleClick = () => {
    setState((prevState) => ({
      ...prevState,
      pageSize: prevState.pageSize + state.pageSize,
    }));
  };

  const closeModal = () => {
    setState((prevState) => ({
      ...prevState,
      showModal: false,
      selectedEventId: null,
    }));
  };

  const PopupModal = ({ onClose, eventId }) => (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        transition: "opacity 0.3s ease-in-out",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "8px",
          textAlign: "center",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          width: "400px",
          maxWidth: "80%",
          position: "relative",
          animation: "fadeIn 0.5s",
        }}
      >
        <button
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            background: "transparent",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
          }}
          onClick={onClose}
        >
          &times;
        </button>

        <b>
          <p>
            "It looks like you’re not logged in! Not a member yet? Sign up now
            to join the event or Register as guest u and be part of the experience!".
          </p>
        </b>
        <button
          style={{
            backgroundColor: "#f15b43",
            color: "white",
            padding: "10px 20px",
            margin: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() =>
          (window.location.href = `/auth/skills?event=${numberToString(
            eventId
          )}`)
          }
        >
          Go to NBC Member Register
        </button>
        <button
          style={{
            backgroundColor: "#f15b43",
            color: "white",
            padding: "10px 20px",
            margin: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() =>
            (window.location.href = `/auth/eventparticipationform/${numberToString(eventId)}`)
          }
        >
          Register as a Guest User
        </button>
        <button
          style={{
            backgroundColor: "#f15b43",
            color: "white",
            padding: "10px 20px",
            margin: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() =>
          (window.location.href = `/auth/login?event=${numberToString(
            eventId
          )}`)
          }
        >
          Login
        </button>
      </div>
    </div>
  );

  const currentDateIST = new Date();

  const handleRegisterClick = (event) => {
    const eventExpiryDateTime = new Date(event.endDateTime);
    const isExpired = eventExpiryDateTime < currentDateIST;

    if (!isExpired && event.allowParticipants === 1) {
      if (user) {
        confirmAlert({
          title: "Confirm to register for this event",
          message: "Are you sure you want to register for this event?",
          buttons: [
            {
              label: "Yes",
              onClick: () => {
                (window.location.href = `/auth/eventparticipationform/${numberToString(event?.eventId)}`)
              },
            },
            {
              label: "No",
            },
          ],
        });
      } else {
        setState((prevState) => ({
          ...prevState,
          showModal: true,
          selectedEventId: event.eventId,
        }));
      }
    } else if (!isExpired && event.categoryId === 31) {
      window.location.href = "/auth/register";
    } else {
      if (!user) {
        setState((prevState) => ({
          ...prevState,
          showModal: true,
          selectedEventId: event.eventId,
        }));
      }
    }
  };


  return (
    <>
      {localLoading || isLoading ? (
        <Loader />
      ) : (
        <>

          <div className="page-header parallaxie">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-12">
                  <div className="page-header-box">
                    <h1 className="text-anime-style-2" data-cursor="-opaque">Events</h1>
                    <nav className="wow fadeInUp">
                      <ol className="breadcrumb">
                        <li className="breadcrumb-item">
                          <Link href="/">home</Link>
                        </li>
                        <li className="breadcrumb-item active" aria-current="page">
                          Events
                        </li>
                      </ol>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="page-team">
            <div className="container">
              <div className="row">
                {clientAllEvents?.map((event) => {
                  const eventExpiryDateTime = new Date(event.endDateTime);
                  const currentDateIST = new Date();
                  const isExpired = eventExpiryDateTime < currentDateIST;

                  return (
                    <div className="col-lg-12 col-md-6" key={event.eventId}>
                      <div className="team-item wow fadeInUp" data-wow-delay="0.2s">
                        <div className="service-entry-content-list m-0">
                          <div className="service-entry-content-item">
                            <div className="service-entry-image">
                              <figure className="ul-event-img image-anime reveal">
                                <div className="position-relative" style={{ width: "100%", height: "300px" }}>
                                  <Image
                                    src={event.imageUrl}
                                    alt={event.title}
                                    layout="fill"
                                    objectFit="cover"
                                    className="rounded"
                                  />
                                </div>
                                <span className="date">
                                  {formatDate(event.startDateTime)} <span className="mt-2">{formatMonth(event.startDateTime)}</span>
                                </span>
                              </figure>
                            </div>

                            <div className="service-entry-content-box wow fadeInUp">
                              <div className="service-entry-content">
                                <h2 className="fw-bold mb-2">{event.title}</h2>
                                {(() => {
                                  const parser = new DOMParser();
                                  const htmlDoc = parser.parseFromString(event.description, "text/html");
                                  const textElements = htmlDoc.querySelectorAll("p");
                                  const parsedText = Array.from(textElements)
                                    .map((p) => p.innerText)
                                    .join(" ");
                                  return <p>{truncateText(parsedText, 100)}</p>;
                                })()}

                                <div className="d-flex flex-wrap gap-2 mt-2">
                                  <Link
                                    href={`/mediaevents/event/${rewriteUrl(event?.title)}-${numberToString(event?.eventId)}`}
                                    className="ul-btn"
                                  >
                                    <i className="fas fa-angle-double-right"></i> Event Details
                                  </Link>

                                  {!isExpired &&
                                    (event.allowParticipants === 1 || event.categoryId === 31) && (
                                      <button
                                        onClick={() => handleRegisterClick(event)}
                                        className="ul-btn"
                                      >
                                        <i className="fas fa-user-plus"></i>Register
                                      </button>
                                    )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                }
                )}
                {hasMore && (
                  <div className="col-12 text-center mt-4">
                    <button
                      className="ul-btn"
                      onClick={handleClick}
                      disabled={localLoading}
                      style={{
                        backgroundColor: '#f15b43',
                        color: '#fff',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      {localLoading ? "Loading..." : "Load More"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {state.showModal && (
            <PopupModal onClose={closeModal} eventId={state.selectedEventId} />
          )}
        </>
      )}
    </>
  );
};

export default Events;
