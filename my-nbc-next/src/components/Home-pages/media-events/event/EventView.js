'use client';

import Loader from '@/common/Loader';
import { getEvent } from '@/Slice/events';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'next/navigation';
import { numberToString, stringToNumber } from '@/constants/utils';
import EventRegister from '@/common/EventRegister';
import EventRegisterModal from '@/common/EventRegisterModal';

export default function EventView() {
  const { title } = useParams();
  const lastIndex = title.lastIndexOf("-");
  const eventId = title.substring(lastIndex + 1);
  const intID = stringToNumber(eventId);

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

  const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem("user")) : null;

  const [state, setState] = useState({
    showModal: false,
    selectedEventId: null,
  });

  const closeModal = () => {
    setState({ showModal: false, selectedEventId: null });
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
                        style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                        unoptimized
                      />
                    </figure>
                  </div>

                  <div className="post-content space-y-6">
                    <div className="post-entry">
                      <h3 className="wow fadeInUp" data-wow-delay="0.8s">
                        {event?.subtitle || 'About The Event'}
                      </h3>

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
                          <div className="post-social-sharing wow fadeInUp" data-wow-delay="0.5s">
                            <ul className="flex space-x-4">
                              <li><Link href="#"><i className="fa-brands fa-facebook-f"></i></Link></li>
                              <li><Link href="#"><i className="fa-brands fa-linkedin-in"></i></Link></li>
                              <li><Link href="#"><i className="fa-brands fa-instagram"></i></Link></li>
                              <li><Link href="#"><i className="fa-brands fa-x-twitter"></i></Link></li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* <EventRegister
                      eventId={selectedEvent.event_id}
                      isExpired={isExpired}
                      categoryId={selectedEvent.category_id}
                      onNotLoggedIn={handleNotLoggedIn}
                    /> */}

                    {/* Modal for Not Logged In Users */}
                    {modalState.show && (
                      <EventRegisterModal
                        onClose={closeModal}
                        eventId={modalState.eventId}
                      />
                    )}

                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )
      }
    </>
  );
}
