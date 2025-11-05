import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IoIosHeartEmpty } from "react-icons/io";
import { IoIosHeart } from "react-icons/io";
import { FaRegCommentDots } from "react-icons/fa6";
import { jobsData, allposts } from "../data/data";

const ProfilePage = () => {

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Filter posts where username is "Shivansh Srivastav"
    const filteredPosts = allposts.filter(
      (post) => post.userId.username === "Shivansh Srivastav"
    );
    setPosts(filteredPosts);
  }, []);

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

    <div className="container-fluid p-3 mt-4">
      {/* Profile Header */}
      <div className="text-center mb-4">
        <div className="position-relative d-inline-block mb-3">
          <img
            src={userData.profilePicture}
            alt="Profile"
            className="rounded-circle border"
            style={{ width: "150px", height: "150px", objectFit: "cover" }}
          />
          <button
            className="btn btn-sm btn-light position-absolute bottom-0 end-0 border"
            onClick={handleChangePicture}
          >
            Change
          </button>
        </div>
        <h3 className="mb-0">{userData.name}</h3>
        <p className="text-muted mb-0">{userData.email}</p>
        <p className="card-text text-center">{userData.bio}</p>
      </div>

      {/* Profile Settings */}
      {/* <div className="text-center">
        <button className="btn btn-primary me-2" onClick={handleEditProfile}>
          Edit Profile
        </button>
        <button className="btn btn-secondary">Settings</button>
      </div> */}

      <div className="row">
        {/* Left Section */}
        <div className="col-12 col-md-3 mb-4">
          <div className="card">
            <div className="card-header bg-black text-white">
              Analytics
            </div>
            <div className="card-body">
              <h5 className="card-title">Post Impressions</h5>
              <p className="card-text">Companies Applied: 10</p>
              <Link to="/jobs" className="btn btn-dark">
                View Applications
              </Link>
            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="col-12 col-md-6 mb-4">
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
                            <IoIosHeart id="heartIcon" onClick={() => toggleLike(post._id)} style={{ cursor: "pointer" }} />
                          ) : (
                            <IoIosHeartEmpty id="heartIcon" onClick={() => toggleLike(post._id)} style={{ cursor: "pointer" }} />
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

        {/* Right Section */}
        <div className="col-12 col-md-3 mb-4">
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

export default ProfilePage;


// import React from "react";

const userData = {
  profilePicture: "https://picsum.photos/id/256/300", // Replace with user's profile picture URL
  name: "Shivansh Srivastav",
  email: "shivansh14202@gmail.com",
  bio: "A passionate developer who loves to build amazing web applications.",
  location: "Pune Maharashtra",
};

const handleEditProfile = () => {
  // Logic for editing profile
  alert("Edit profile clicked!");
};

const handleChangePicture = () => {
  // Logic for changing profile picture
  alert("Change profile picture clicked!");
};


// export default ProfileSection;


// // import React, { useEffect, useState } from 'react';
// // import axios from 'axios';

// // const Profile = () => {
// //     const [profile, setProfile] = useState(null);

// //     const fetchProfile = async () => {
// //         try {
// //             const token = localStorage.getItem('token');
// //             const { data } = await axios.get(`/api/users/${localStorage.getItem('userId')}`, {
// //                 headers: { Authorization: `Bearer ${token}` },
// //             });
// //             setProfile(data);
// //         } catch (error) {
// //             alert('Failed to fetch profile data.');
// //         }
// //     };

// //     useEffect(() => {
// //         fetchProfile();
// //     }, []);

// //     if (!profile) return <p>Loading profile...</p>;

// //     return (
// //         <div>
// //             <h1>{profile.username}'s Profile</h1>
// //             <p>Email: {profile.email}</p>
// //             <p>Role: {profile.role}</p>
// //             {profile.profilePicture && (
// //                 <img
// //                     src={`/${profile.profilePicture}`}
// //                     alt="Profile"
// //                     style={{ width: 150, height: 150 }}
// //                 />
// //             )}
// //         </div>
// //     );
// // };

// // export default Profile;
