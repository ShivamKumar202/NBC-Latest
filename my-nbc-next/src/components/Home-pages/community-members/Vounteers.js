'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { getAllVolunteers } from '../../../Slice/volunteers';
import Loader from '../../../common/Loader';
import { getAllVillages } from '@/Slice/master';
import { rewriteUrl } from '@/constants';
import { numberToString } from '@/constants/utils';

const Volunteers = () => {
  const [localLoading, setLocalLoading] = useState(false);
  const dispatch = useDispatch();
  const { volunteers, isLoading, totalCount } = useSelector((state) => state.user);
  const { villages } = useSelector((state) => state.masterSlice);

  // Prepare dropdown options
  const villageOptions = [
    { value: 'null', label: 'Select Village' },
    ...(villages?.map((village) => ({
      value: village.villageId,
      label: village.villageName,
    })) || []),
  ];

  const [state, setState] = useState({
    search: '',
    selectedVillage: '',
    pageSize: 9,
    page: 1,
  });

  // 🔹 Fetch villages only once on mount
  useEffect(() => {
    dispatch(getAllVillages());
  }, [dispatch]);

  // 🔹 Fetch data only when page or pageSize changes
  useEffect(() => {
    setLocalLoading(true);
    dispatch(
      getAllVolunteers(state.search, state.page, state.pageSize, state.selectedVillage)
    ).finally(() => {
      setLocalLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, [dispatch, state.page, state.pageSize]);

  // 🔹 Handle input change (search or dropdown)
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 🔹 Triggered when search button or Enter is pressed
  const handleSearch = () => {
    setLocalLoading(true);
    dispatch(
      getAllVolunteers(state.search, 1, state.pageSize, state.selectedVillage)
    ).finally(() => setLocalLoading(false));
  };

  // 🔹 Enter key triggers search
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

  // 🔹 Pagination display
  const getPaginationNumbers = (totalPages, currentPage) => {
    const pages = [];
    const delta = 2;
    pages.push(1);

    if (currentPage - delta > 2) pages.push('...');
    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      pages.push(i);
    }
    if (currentPage + delta < totalPages - 1) pages.push('...');
    if (totalPages > 1) pages.push(totalPages);
    return pages;
  };

  return (
    <>
      {localLoading || isLoading ? (
        <Loader />
      ) : (
        <>
          {/* 🔹 Header Section */}
          <div className="page-header parallaxie">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-12">
                  <div className="page-header-box">
                    <h1 className="text-anime-style-2" data-cursor="-opaque">
                      <span>Our</span> Volunteers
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
                          Volunteers
                        </li>
                      </ol>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 🔹 Volunteers List Section */}
          <div className="page-team">
            <div className="container">
              <form
                className="row main-contact-info-item"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="col-lg-4 col-sm-4 my-2">
                  <select
                    className="form-control form-control-lg"
                    name="selectedVillage"
                    value={state.selectedVillage}
                    onChange={handleInputChange}
                  >
                    {villageOptions.map((option) => (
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
                    Search Volunteer
                  </button>
                </div>
              </form>

              <div className="row">
                {volunteers?.length > 0 ? (
                  volunteers.map((volunteer) => (
                    <div
                      key={volunteer.id || volunteer.email}
                      className="col-lg-4 col-md-6"
                    >
                      <div className="team-item wow fadeInUp">
                        <div className="team-image">
                          <Link
                            href={`/communitymembers/volunteers/detail-page/${rewriteUrl(
                              volunteer?.name
                            )}-${numberToString(volunteer?.volunteerId)}`}
                            data-cursor-text="View"
                          >
                            <figure className="image-anime">
                              <Image
                                src={
                                  volunteer.userProfile || '/default-user.png'
                                }
                                alt={volunteer.name}
                                width={300}
                                height={300}
                              />
                            </figure>
                          </Link>
                        </div>
                        <div className="team-content text-start">
                          <h3>
                            <Link
                              href={`/communitymembers/volunteers/detail-page/${rewriteUrl(
                                volunteer?.name
                              )}-${numberToString(volunteer?.volunteerId)}`}
                            >
                              {volunteer.name}
                            </Link>
                          </h3>
                          <p className="mb-2">
                            <i className="fas fa-map-marker-alt"></i>{' '}
                            {volunteer.village || 'N/A'}
                          </p>
                          <strong>
                            <a href={`mailto:${volunteer.email}`}>
                              <i className="fas fa-envelope"></i>{' '}
                              {volunteer.email}
                            </a>
                          </strong>
                          <div className="social-links mt-3">
                            <Link
                              className="cutm-con-link"
                              href={`/communitymembers/volunteers/detail-page/${rewriteUrl(
                                volunteer?.name
                              )}-${numberToString(volunteer?.volunteerId)}`}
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
                    <p>No volunteers found.</p>
                  </div>
                )}
              </div>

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
        </>
      )}
    </>
  );
};

export default Volunteers;
