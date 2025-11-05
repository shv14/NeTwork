import React, { useEffect, useState } from "react";
import axios from "axios";
import { IoIosHeartEmpty } from "react-icons/io";
import { IoIosHeart } from "react-icons/io";
import { FaRegCommentDots } from "react-icons/fa6";
import { jobsData, allposts } from "../data/data";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [isFilled, setIsFilled] = useState(false);
  const [posts, setPosts] = useState(allposts);

  // const [opportunities, setOpportunities] = useState([
  //   {
  //     "id": "1",
  //     "title": "Intern Data Scientist, AI Services",
  //     "description": "Internship Drive of PRGX India Pvt. Ltd. (The drive is only for Artificial Intelligence and Machine Learning)",
  //     "link": "https://mitadt.pod.ai/d/iStA5C/opportunities/ZLE_i1/"
  //   },
  //   {
  //     "id": "2",
  //     "title": "PhysicsWallah’s",
  //     "description": "PhysicsWallah’s Content Strategist-Technology Traineeship Program – Campus Hiring",
  //     "link": "https://mitadt.pod.ai/d/iStA5C/applications/lP51q1/"
  //   },
  //   {
  //     "id": "3",
  //     "title": "Software Development Intern",
  //     "description": "6-month internship program offering a unique opportunity to work on live projects, collaborate with experienced developers, and gain hands-on experience in software development.",
  //     "link": "https://mitadt.pod.ai/d/iStA5C/applications/8G-qY1/"
  //   },
  // ]
  // );

  // Fetch posts and opportunities
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const postsResponse = await axios.get("/api/posts");
  //       const opportunitiesResponse = await axios.get("/api/opportunities");
  //       setPosts(postsResponse.data);
  //       setOpportunities(opportunitiesResponse.data);
  //     } catch (error) {
  //       console.error("Error fetching data", error);
  //     }
  //   };
  //   fetchData();
  // }, []);

  const toggleLike = (postId) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post._id === postId
          ? { ...post, liked: !post.liked } // Toggle like for the specific post
          : post // Keep other posts unchanged
      )
    );
  };


  return (
    <div className="container-fluid p-3">
      <div className="row">
        {/* Left Sidebar */}
        <div className="col-12 col-md-3 mb-3 mb-md-0">
          <div className="card shadow-sm">
            <div className="card-header bg-black text-white">
              Dashboard
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <Link to="/resume" className="text-decoration-none text-info">Resume (1)</Link>
              </li>
              <li className="list-group-item">
                <Link to="/messages" className="text-decoration-none text-info">Messages (20)</Link>
              </li>
              <li className="list-group-item">
                <Link to="/notifications" className="text-decoration-none text-info">Notifications (5)</Link>
              </li>
              <li className="list-group-item">
                <Link to="/jobs" className="text-decoration-none text-info">Jobs ({jobsData.length})</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Main Content (Posts) */}
        <div className="col-12 col-md-6 mb-3 mb-md-0">
          <div className="card shadow-sm">
            <div className="card-header bg-black text-white">
              Posts ({posts.length})
            </div>
            <div className="card-body">
              {posts.length ? (
                posts.map((post) => (
                  <div key={post._id} className="mb-3">
                    <div className="card">
                      <div className="card-body">
                        <div className="d-flex mb-2">
                          <img
                            src={`${post.profilepicture}`}
                            alt="User Avatar"
                            className="rounded-circle me-2"
                            style={{ width: "45px", height: "45px" }}
                          />
                          <div>
                            <h5 className="card-title mb-0">{post.userId.username}</h5>
                            <span className="card-title text-muted small">{post.title}</span>
                          </div>
                        </div>
                        <p className="card-text">{post.content}</p>
                        {post.media && (
                          <img
                            src={`${post.media}`}
                            alt="Post Media"
                            className="img-fluid rounded"
                          />
                        )}
                        <div className="d-flex mt-3 align-items-center">

                          {post.liked ? (
                            <IoIosHeart id="heartIcon" onClick={() => toggleLike(post._id)} style={{cursor: "pointer"}} />
                          ) : (
                            <IoIosHeartEmpty id="heartIcon" onClick={() => toggleLike(post._id)} style={{cursor: "pointer"}} />
                          )}
                          <span className="mx-2 me-4">Like</span>
                          <FaRegCommentDots />
                          <span className="mx-2">Comment</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p>No posts available.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar (Opportunities) */}
        <div className="col-12 col-md-3">
          <div className="card shadow-sm">
            <div className="card-header bg-black text-white">
              Opportunities ({jobsData.length})
            </div>
            <ul className="list-group list-group-flush">
              {jobsData.length ? (
                jobsData.map((opportunity) => (
                  <li key={opportunity.id} className="list-group-item">
                    <h6 className="fw-bold mb-0">{opportunity.title}</h6>
                    <p className="small text-muted mb-1">
                      {opportunity.company}
                    </p>
                    <p className="small text-muted mb-1">
                      {opportunity.description}
                    </p>
                    <a
                      href={opportunity.link}
                      className="text-info text-decoration-none small"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Click here for the link
                    </a>
                  </li>
                ))
              ) : (
                <li className="list-group-item">No opportunities available.</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;