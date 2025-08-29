'use client';

import Loader from '@/common/Loader';
import { getEvent } from '@/Slice/events';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'next/navigation';
import { numberToString, stringToNumber } from '@/constants/utils';

export default function EventView() {
  const { title } = useParams();
  const lastIndex = title.lastIndexOf("-");
  const eventId = title.substring(lastIndex + 1);
  const intID = stringToNumber(eventId);

  const [shareUrl, setShareUrl] = useState('');

  const dispatch = useDispatch();
  const { event, isLoading } = useSelector((state) => state.event);

  const [localLoading, setLocalLoading] = useState(true);

  useEffect(() => {
    setLocalLoading(true);
    const delayDebounce = setTimeout(() => {
      if (intID)
        dispatch(getEvent(intID)).finally(() => {
          setLocalLoading(false);
        });
    }, 500);

    return () => {
      clearTimeout(delayDebounce);
      setLocalLoading(false);
    };
  }, [dispatch, intID]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
  }, []);

  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem("user")) : null;

  const [state, setState] = useState({
    showModal: false,
    selectedEventId: null,
  });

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
            &quot;It looks like you&rsquo;re not logged in! Not a member yet? Sign up now
            to join the event and be part of the experience!&quot;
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
          (window.location.href = `/auth/registermember?event=${numberToString(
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
          (window.location.href = `/auth/eventparticipationform/${numberToString(
            eventId
          )}`)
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
          (window.location.href = `/auth/signin?event=${numberToString(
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
  const eventExpiryDateTime = new Date(event?.endDateTime);
  const isExpired = eventExpiryDateTime < currentDateIST;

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
                dispatch(addEventParticipant({ email, intID }))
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
          {state.showModal && (
            <PopupModal onClose={closeModal} eventId={state.selectedEventId} />
          )}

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
          <div className="page-single-post py-12">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="post-image mb-6">
                    <figure className="image-anime reveal">
                      <Image
                        src={event?.imageUrl || "/images/post-1.jpg"}
                        alt={event?.title || "Event Image"}
                        width={1200}
                        height={600}
                        className="w-full h-auto"
                      />
                    </figure>
                  </div>
                  <div className="post-content space-y-6">
                    <div className="post-entry">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          marginBottom: '20px',
                          gap: '10px',
                        }}
                      >
                        <h3>
                          {event?.subtitle || 'About The Event'}
                        </h3>

                        {!isExpired && (event.allowParticipants === 1 || event.categoryId === 31) && (
                          <button
                            onClick={() => handleRegisterClick(event)}
                            style={{
                              backgroundColor: '#f15b43',
                              color: 'white',
                              border: 'none',
                              padding: '8px 16px',
                              borderRadius: '4px',
                              fontWeight: 500,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                            }}
                          >
                            <i
                              className="fas fa-user-plus"
                              style={{ marginRight: '5px' }}
                            ></i>
                            Register
                          </button>
                        )}
                      </div>
                      <div
                        className="wow fadeInUp"
                        data-wow-delay="0.2s"
                        dangerouslySetInnerHTML={{ __html: event?.description || '' }}
                      />

                      {event?.objectives && (
                        <>
                          <h3 className="wow fadeInUp" data-wow-delay="1s">
                            Objectives
                          </h3>
                          <ul className="list-disc list-inside wow fadeInUp" data-wow-delay="1.2s">
                            {event.objectives.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </>
                      )}
                    </div>

                    <div className="post-tag-links">
                      <div className="row items-center">
                        <div className="col-lg-8">
                          <div className="post-tags wow fadeInUp" data-wow-delay="0.5s">
                            <span className="tag-links">
                              Tags:
                              {event?.tags?.map((tag, idx) => (
                                <Link key={idx} href="#" className="ml-2">
                                  {tag}
                                </Link>
                              ))}
                            </span>
                          </div>
                        </div>

                        <div className="col-lg-4">
                          <div
                            className="post-social-sharing wow fadeInUp"
                            data-wow-delay="0.5s"
                          >
                            <ul className="flex space-x-4 text-lg">
                              <li>
                                <a
                                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                                    shareUrl
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <i className="fa-brands fa-facebook-f"></i>
                                </a>
                              </li>

                              <li>
                                <a
                                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
                                    shareUrl
                                  )}&title=${encodeURIComponent(
                                    event?.title || ''
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <i className="fa-brands fa-linkedin-in"></i>
                                </a>
                              </li>

                              {/* <li>
                                <a
                                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                                    `📝 ${event?.title || ''}\n${shareUrl}`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <i className="fa-brands fa-whatsapp"></i>
                                </a>
                              </li> */}

                              <li>
                                <a
                                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                                    shareUrl
                                  )}&text=${encodeURIComponent(
                                    event?.title || ''
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <i className="fa-brands fa-x-twitter"></i>
                                </a>
                              </li>

                              {/* <li>
                                <button
                                  onClick={handleWebShare}
                                  className="bg-gray-200 rounded-full px-2 py-1 text-sm"
                                >
                                  <i className="fa-solid fa-share-nodes"></i>
                                </button>
                              </li> */}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div >
          </div >
        </>
      )
      }
      {
        state.showModal && (
          <PopupModal onClose={closeModal} eventId={state.selectedEventId} />
        )
      }
    </>
  );
}
