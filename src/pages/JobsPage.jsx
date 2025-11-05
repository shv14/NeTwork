import React, { useState } from "react";
import { jobsData, applicationsData, offersData } from "../data/data"; 

const JobsPage = () => {
    const [activeTab, setActiveTab] = useState("Jobs");
    const renderContent = () => {
        if (activeTab === "Jobs") {
            return jobsData.map((job) => (
                <div key={job.id} className="card mb-3">
                    <div className="card-body">
                        <div className="d-flex justify-content-between">
                            <div className="d-flex flex-column">
                                <h6 className="card-title mb-0 fw-bold">{job.title}</h6>
                                <p className="card-text">{job.company}</p>
                            </div>
                            <span className="border rounded-pill h-25 px-3 align-content-center bg-success bg-opacity-25">{job.status}</span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between w-50">
                            <div>
                                <p className="mb-0">Job Type</p>
                                <span className="text-muted">{job.type}</span>
                            </div>
                            <div>
                                <p className="mb-0">Location</p>
                                <span className="text-muted">{job.location}</span>
                            </div>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between">
                            <p className="mb-0 text-success opacity-75">Registrations closes on {job.deadline} </p>
                            <a className="text-primary px-3 text-decoration-none align-content-center" href="#">View details -</a>
                        </div>
                    </div>
                </div>
            ));
        } else if (activeTab === "Applications") {
            return applicationsData.map((application) => (
                <div key={application.id} className="card mb-3">
                    <div className="card-body">
                        <div className="d-flex justify-content-between">
                            <div className="d-flex flex-column">
                                <h6 className="card-title mb-0 fw-bold">{application.title}</h6>
                                <p className="card-text">{application.company}</p>
                            </div>
                            <span className="border rounded-pill h-25 px-3 align-content-center bg-success bg-opacity-25">{application.status}</span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between w-50">
                            <div>
                                <p className="mb-0">Job Type</p>
                                <span className="text-muted">{application.type}</span>
                            </div>
                            <div>
                                <p className="mb-0">Location</p>
                                <span className="text-muted">{application.location}</span>
                            </div>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between">
                            <p className="mb-0 text-danger">Registrations closed on {application.deadline} - 4.00 pm </p>
                            <a className="text-primary px-3 text-decoration-none align-content-center" href="#">View details -</a>
                        </div>
                    </div>
                </div>
            ));
        } else if (activeTab === "Offers") {
            return offersData.map((offer) => (
                <div key={offer.id} className="card mb-3">
                    <div className="card-body">
                        <div className="d-flex justify-content-between">
                            <div className="d-flex flex-column">
                                <h6 className="card-title mb-0 fw-bold">{offer.title}</h6>
                                <p className="card-text">{offer.company}</p>
                            </div>
                            <span className="border rounded-pill h-25 px-3 align-content-center bg-success bg-opacity-25">{offer.status}</span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between w-50">
                            <div>
                                <p className="mb-0">Job Type</p>
                                <span className="text-muted">{offer.type}</span>
                            </div>
                            <div>
                                <p className="mb-0">Location</p>
                                <span className="text-muted">{offer.location}</span>
                            </div>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between">
                            <p className="mb-0 text-danger">Registrations closed on {offer.deadline} - 4.00 pm </p>
                            <a className="text-primary px-3 text-decoration-none align-content-center" href="#">View details -</a>
                        </div>
                    </div>
                </div>
            ));
        }
    };

    return (
        <div className="container mt-4">
            <ul className="nav nav-tabs">
                <li className="nav-item">
                    <button
                        className={`nav-link ${activeTab === "Jobs" ? "active" : ""}`}
                        onClick={() => setActiveTab("Jobs")}
                    >
                        Opportunities
                    </button>
                </li>
                <li className="nav-item">
                    <button
                        className={`nav-link ${activeTab === "Applications" ? "active" : ""}`}
                        onClick={() => setActiveTab("Applications")}
                    >
                        Applications
                    </button>
                </li>
                <li className="nav-item">
                    <button
                        className={`nav-link ${activeTab === "Offers" ? "active" : ""}`}
                        onClick={() => setActiveTab("Offers")}
                    >
                        Offers
                    </button>
                </li>
            </ul>
            <div className="mt-4">{renderContent()}</div>
        </div>
    );
};

export default JobsPage;
