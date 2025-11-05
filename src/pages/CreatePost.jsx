import React, { useState } from "react";

const CreatePost = ({ allposts, setAllPosts, loggedInUsername, userTitle }) => {

    // const [profilePicturePreview, setProfilePicturePreview] = useState("");
    const [mediaPreview, setMediaPreview] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        media: "",
        profilepicture: "",
        job_status: [],
    });

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setMediaPreview(reader.result);
                setFormData({ ...formData, media: reader.result }); // Save base64 string
            };
            reader.readAsDataURL(file);
        }
    };


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // const handleProfilePictureChange = (e) => {
    //     const file = e.target.files[0];
    //     if (file) {
    //         const reader = new FileReader();
    //         reader.onloadend = () => {
    //             setProfilePicturePreview(reader.result); // Preview the selected image
    //             setFormData({ ...formData, profilepicture: reader.result }); // Save base64 string
    //         };
    //         reader.readAsDataURL(file);
    //     }
    // };

    // const handleJobStatusChange = (e) => {
    //     const { value, checked } = e.target;
    //     setFormData((prev) => ({
    //         ...prev,
    //         job_status: checked
    //             ? [...prev.job_status, value]
    //             : prev.job_status.filter((status) => status !== value),
    //     }));
    // };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newPost = {
            _id: new Date().getTime().toString(), // Unique ID
            userId: { username: loggedInUsername.username },
            title: userTitle,
            profilepicture: loggedInUsername.profilepicture, // From App.js
            ...formData,
            liked: false,
        };

        setAllPosts([...allposts, newPost]); // Add the new post to allposts
        alert("Post created successfully!");
    };

    return (
        <div className="container-fluid p-5 d-flex justify-content-center">
            <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: "500px" }}>
                <h3 className="text-center mb-4">Create Post</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="content" className="form-label">Content</label>
                        <textarea
                            className="form-control"
                            id="content"
                            name="content"
                            rows="3"
                            value={formData.content}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="media" className="form-label">Media URL</label>
                        <input
                            type="file"
                            className="form-control"
                            id="media"
                            onChange={(e) => handleFileChange(e, "media")}
                            accept="image/*,video/*"
                        />
                        {mediaPreview && (
                            <div className="mt-3 text-center">
                                {mediaPreview.includes("image") ? (
                                    <img
                                        src={mediaPreview}
                                        alt="Media Preview"
                                        style={{ width: "100%", maxHeight: "200px" }}
                                    />
                                ) : (
                                    <video
                                        src={mediaPreview}
                                        controls
                                        style={{ width: "100%", maxHeight: "200px" }}
                                    />
                                )}
                            </div>
                        )}
                    </div>
                    {/* <div className="mb-3">
                        <label htmlFor="profilepicture" className="form-label">Profile Picture URL</label>
                        <input
                            type="file"
                            className="form-control"
                            id="profilepicture"
                            onChange={(e) => handleFileChange(e, "profilepicture")}
                            accept="image/*"
                        />
                        {profilePicturePreview && (
                            <div className="mt-3 text-center">
                                <img
                                    src={profilePicturePreview}
                                    alt="Profile Preview"
                                    style={{ width: "100px", height: "100px", borderRadius: "50%" }}
                                />
                            </div>
                        )}
                    </div> */}
                    {/* <div className="mb-3">
                        <label className="form-label">Job Status</label>
                        <div className="form-check">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="jobStatus1"
                                value="1"
                                onChange={handleJobStatusChange}
                            />
                            <label className="form-check-label" htmlFor="jobStatus1">Status 1</label>
                        </div>
                        <div className="form-check">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="jobStatus2"
                                value="2"
                                onChange={handleJobStatusChange}
                            />
                            <label className="form-check-label" htmlFor="jobStatus2">Status 2</label>
                        </div>
                    </div> */}
                    <button type="submit" className="btn btn-dark w-100">Create Post</button>
                </form>
            </div>
        </div>
    );
};

export default CreatePost;
