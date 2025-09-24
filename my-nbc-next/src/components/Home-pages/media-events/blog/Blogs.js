'use client';
import { getPaginatedBlogs } from "@/Slice/blogs";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import Loader from "@/common/Loader";
import { numberToString } from "@/constants/utils";
import { rewriteUrl } from "@/constants";

const Blogs = () => {
  const isPublished = true;
  const isApproved = true;
  const dispatch = useDispatch();
  const { blogsList, isLoading, blogsCount } = useSelector((state) => state.blog);

  const [localLoading, setLocalLoading] = useState(false);

  const [state, setState] = useState({
    search: "",
    page: 1,
    pageSize: 9,
  });

  useEffect(() => {
    setLocalLoading(true);
    const delayDebounce = setTimeout(() => {
      dispatch(getPaginatedBlogs(state.search, state.page, state.pageSize, null, isPublished, isApproved))
        .finally(() => setLocalLoading(false));
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [dispatch, state.search, state.page, state.pageSize]);

  const totalPages = Math.ceil(blogsCount / state.pageSize);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setState((prev) => ({ ...prev, page: newPage }));
    }
  };

  const getPaginationNumbers = (totalPages, currentPage) => {
    const pages = [];
    const delta = 2;

    pages.push(1);
    if (currentPage - delta > 2) pages.push('...');

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      pages.push(i);
    }

    if (currentPage + delta < totalPages - 1) pages.push('...');
    if (totalPages > 1) pages.push(totalPages);

    return pages;
  };

  const formatDate = (dateStr) => moment(dateStr).format("DD MMM, YYYY");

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
                      <span>Latest</span> blog
                    </h1>
                    <nav className="wow fadeInUp">
                      <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">blog</li>
                      </ol>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="page-blog">
            <div className="container">
              <div className="row">
                {blogsList?.length > 0 ? blogsList.map((post, index) => {
                  const blogUrl = `/mediaevents/blog/${rewriteUrl(post?.title || "")}-${numberToString(post?.blog_id || 0)}`;
                  return (
                    <div className="col-lg-4 col-md-6" key={post.blog_id || index}>
                      <div className="post-item wow fadeInUp" data-wow-delay={`${index * 0.2}s`}>
                        <div className="post-featured-image" style={{ position: 'relative', width: '100%', height: '250px' }}>
                          <Link href={blogUrl}>
                            <Image
                              src={post.thumbnail_url || '/default-image.png'}
                              alt={post.title}
                              fill
                              style={{ objectFit: 'cover' }}
                            />
                          </Link>
                        </div>

                        <div className="post-item-header">
                          <div className="post-item-meta">
                            <ul>
                              <li>{formatDate(post.published_on)}</li>
                            </ul>
                          </div>
                          <div className="post-item-content">
                            <h2>
                              <Link href={blogUrl}>{post.title}</Link>
                            </h2>
                          </div>
                        </div>

                        <div className="blog-item-btn">
                          <Link href={blogUrl} className="readmore-btn">read more</Link>
                        </div>
                      </div>
                    </div>
                  );
                }) : (
                  <div className="col-12 text-center"><p>No blogs found.</p></div>
                )}
              </div>

              {totalPages > 1 && (
                <div className="col-12 text-center mt-4">
                  <nav>
                    <ul className="pagination justify-content-center">
                      <li className={`page-item ${state.page === 1 ? 'disabled' : ''}`}>
                        <button
                          className="page-link"
                          onClick={() => handlePageChange(state.page - 1)}
                        >
                          Previous
                        </button>
                      </li>

                      {getPaginationNumbers(totalPages, state.page).map((page, index) => (
                        <li
                          key={index}
                          className={`page-item ${page === state.page ? 'active' : ''} ${page === '...' ? 'disabled' : ''}`}
                        >
                          {page === '...' ? (
                            <span className="page-link" style={{ backgroundColor: '#2c466e', color: 'white', border: 'none' }}>...</span>
                          ) : (
                            <button
                              className="page-link"
                              onClick={() => handlePageChange(page)}
                            >
                              {page}
                            </button>
                          )}
                        </li>
                      ))}

                      <li className={`page-item ${state.page === totalPages ? 'disabled' : ''}`}>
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

export default Blogs;
