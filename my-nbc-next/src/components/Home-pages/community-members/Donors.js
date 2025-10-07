'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { getAllDonors } from '../../../Slice/bloodDonation';
import { BloodGroupOptions, rewriteUrl } from '@/constants';
import Loader from '../../../common/Loader';
import { numberToString } from '@/constants/utils';

const Donors = () => {
  const [localLoading, setLocalLoading] = useState(false);
  const dispatch = useDispatch();
  const { donors, isLoading, totalCount } = useSelector((state) => state.donor);

  const [state, setState] = useState({
    search: '',
    selectedBloodGroup: '',
    pageSize: 9,
    page: 1,
  });

  // Fetch data only on page/pageSize change
  useEffect(() => {
    setLocalLoading(true);
    dispatch(
      getAllDonors(state.search, state.page, state.pageSize, state.selectedBloodGroup)
    ).finally(() => {
      setLocalLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' }); // scroll to top after pagination
    });
  }, [dispatch, state.page, state.pageSize]);

  // Handle search and filters
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setState((prev) => ({
      ...prev,
      [name]: value,
      page: 1,
    }));
  };

  // Search button or Enter press
  const handleSearch = () => {
    setLocalLoading(true);
    dispatch(
      getAllDonors(state.search, 1, state.pageSize, state.selectedBloodGroup)
    ).finally(() => {
      setLocalLoading(false);
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };

  const totalPages = Math.ceil(totalCount / state.pageSize);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setState((prev) => ({
        ...prev,
        page: newPage,
      }));
    }
  };

  const getPaginationNumbers = (totalPages, currentPage) => {
    const pages = [];
    const delta = 2;

    pages.push(1);

    if (currentPage - delta > 2) {
      pages.push('...');
    }

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      pages.push(i);
    }

    if (currentPage + delta < totalPages - 1) {
      pages.push('...');
    }

    if (totalPages > 1) {
      pages.push(totalPages);
    }

    return pages;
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
                    <h1 className="text-anime-style-2" data-cursor="-opaque">
                      <span>Our</span> Donors
                    </h1>
                    <nav className="wow fadeInUp">
                      <ol className="breadcrumb">
                        <li className="breadcrumb-item">
                          <Link href="/">home</Link>
                        </li>
                        <li
                          className="breadcrumb-item active"
                          aria-current="page"
                        >
                          Donors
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
              <form
                className="row main-contact-info-item"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="col-lg-4 col-sm-4 my-2">
                  <select
                    className="form-control form-control-lg"
                    name="selectedBloodGroup"
                    value={state.selectedBloodGroup}
                    onChange={handleInputChange}
                  >
                    {BloodGroupOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-lg-4 col-sm-4 my-2">
                  <input
                    type="text"
                    name="search"
                    className="form-control form-control-lg bg-white"
                    placeholder="Search Name"
                    value={state.search}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyPress}
                  />
                </div>

                <div className="col-lg-4 col-sm-4 my-2">
                  <button
                    type="button"
                    className="btn text-white w-100 form-control btn-lg btn-block"
                    style={{ background: 'rgb(241, 91, 68)' }}
                    onClick={handleSearch}
                  >
                    Search Donor
                  </button>
                </div>
              </form>

              <div className="row mt-4">
                {donors?.length > 0 ? (
                  donors.map((donor) => (
                    <div key={donor?.donorId} className="col-lg-4 col-md-6">
                      <div className="team-item wow fadeInUp">
                        <div className="team-image">
                          <Link
                            href={`/communitymembers/donors/detail-page/${rewriteUrl(
                              donor?.name
                            )}-${numberToString(donor?.donorId)}`}
                            data-cursor-text="View"
                          >
                            <figure className="image-anime">
                              <Image
                                src={donor?.userProfile || '/default-user.png'}
                                alt={donor?.name}
                                width={300}
                                height={300}
                              />
                            </figure>
                          </Link>
                        </div>
                        <div className="team-content text-start">
                          <h3>
                            <Link
                              href={`/communitymembers/donors/detail-page/${rewriteUrl(
                                donor?.name
                              )}-${numberToString(donor?.donorId)}`}
                            >
                              {donor.name}
                            </Link>
                          </h3>
                          <p className="mb-2">
                            <i className="fas fa-tint"></i> Blood Group:{' '}
                            <strong>{donor?.bloodType || 'N/A'}</strong>
                          </p>
                          <p className="mb-2">
                            <i className="fas fa-map-marker-alt"></i>{' '}
                            {donor.village || 'N/A'}
                          </p>
                          <strong>
                            <a href={`mailto:${donor.email}`}>
                              <i className="fas fa-envelope"></i> {donor.email}
                            </a>
                          </strong>
                          <div className="social-links">
                            <Link
                              className="cutm-con-link mt-4"
                              href={`/communitymembers/donors/detail-page/${rewriteUrl(
                                donor?.name
                              )}-${numberToString(donor?.donorId)}`}
                            >
                              View Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-12 text-center mt-4">
                    <p>No donors found.</p>
                  </div>
                )}

                {totalPages > 1 && (
                  <div className="col-12 text-center mt-4">
                    <nav>
                      <ul className="pagination justify-content-center">
                        <li
                          className={`page-item ${
                            state.page === 1 ? 'disabled' : ''
                          }`}
                        >
                          <button
                            className="page-link"
                            onClick={() => handlePageChange(state.page - 1)}
                          >
                            Previous
                          </button>
                        </li>

                        {getPaginationNumbers(totalPages, state.page).map(
                          (page, index) => (
                            <li
                              key={index}
                              className={`page-item ${
                                page === state.page ? 'active' : ''
                              } ${page === '...' ? 'disabled' : ''}`}
                            >
                              {page === '...' ? (
                                <span className="page-link">...</span>
                              ) : (
                                <button
                                  className="page-link"
                                  onClick={() => handlePageChange(page)}
                                >
                                  {page}
                                </button>
                              )}
                            </li>
                          )
                        )}

                        <li
                          className={`page-item ${
                            state.page === totalPages ? 'disabled' : ''
                          }`}
                        >
                          <button
                            className="page-link"
                            onClick={() => handlePageChange(state.page + 1)}
                          >
                            Next
                          </button>
                        </li>
                      </ul>
                    </nav>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Donors;
