import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import "../css/resume.css"
import { resumeData } from "../data/resumedata";

const ResumePage = () => {
  const contentRef = useRef();
  const name = resumeData.name;
  // Initialize the react-to-print function with contentRef
  const reactToPrintFn = useReactToPrint({
    contentRef,
    documentTitle: `${name} Nexus Alumni Resume`, // Title of the downloaded file
  });

  // Resume data object for dynamic rendering
  return (
    <div className="container my-5">
      {/* Header Section */}
      <div className="d-flex justify-content-between mb-4">
        <h1 className="fw-bold">Resume</h1>
        <button className="rounded" onClick={reactToPrintFn}>
          Download Resume
        </button>
      </div>

      {/* Resume Content */}
      <div className="border rounded">
        <div className="p-4 printable-content" ref={contentRef}>
          {/* User Info */}
          <div className="text-center mb-3">
            <h2 className="fw-bold mb-0">{resumeData.name}</h2>
            <p className="text-muted mb-0">{resumeData.title}</p>
            <div className="d-flex justify-content-center">
              <p className="mx-2 text-muted fst-italic">{resumeData.contact.email}</p> /
              <p className="mx-2 text-muted fst-italic">{resumeData.contact.phone}</p> /
              <p className="mx-2 text-muted fst-italic">{resumeData.contact.address}</p>
            </div>
          </div>

          {/* Contact Details */}
          <div className="mb-3">
            <h4 className="fw-bold mb-2 text-center">Summary</h4>
            <p>
              {resumeData.summary.description}
            </p>
          </div>

          {/* Skills */}
          <div className="mb-3">
            <h4 className="fw-bold mb-2">Skills</h4>
            <ul className="list-inline d-flex flex-wrap">
              {resumeData.skills.map((skill, index) => (
                <li key={index} className="list-inline-item d-flex text-light bg-secondary rounded-pill p-1 mb-2">
                  <span className="badge fw-normal">{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Experience */}
          <div className="mb-3">
            <h4 className="fw-bold mb-2">Experience</h4>
            {resumeData.experience.map((exp, index) => (
              <div key={index}>
                <div className="d-flex justify-content-between">
                  <p className="fw-bold mb-1">{exp.company},&nbsp;{exp.role}</p>
                  <p className="mx-2 text-muted fst-italic mb-1">{exp.duration}</p>
                </div>
                <p className="mb-2">{exp.summary}</p>
                <ul>
                  {exp.description.map((desc, index) => (
                    <li key={index}>
                      <p className="mb-2">{desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="mb-3">
            <h4 className="fw-bold mb-2">Education</h4>
            {resumeData.education.map((edu, index) => (
              <div key={index} className="mb-3">
                <div className="d-flex justify-content-between">
                  <p className="fw-bold mb-0">{edu.degree}</p>
                  <p className="mx-2 text-muted fst-italic mb-0">{edu.year}</p>
                </div>
                <p className="d-flex justify-content-between">{edu.institution} <span className="mx-2 text-muted fst-italic mb-0">{edu.location}</span></p>
              </div>
            ))}
          </div>

          <div className="mb-3">
            <h4 className="fw-bold mb-2">Projects</h4>
            {resumeData.projects.map((project, index) => (
              <div key={index}>
                <li className="d-flex"> <p className="mb-1 fw-bold">{project.name} &nbsp; </p> | <span className="mx-2 text-muted fst-italic mb-0">{project.skills}</span></li>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mb-3">
            <h4 className="fw-bold mb-2">Certifications</h4>
            {resumeData.certifications.map((cert, index) => (
              <div key={index}>
                <li className="mb-0">{cert.title}</li>
              </div>
            ))}
          </div>

          <div className="mb-3">
            <h4 className="fw-bold mb-2">Web Links</h4>
            {resumeData.links.map((link, index) => (
              <div key={index}>
                <li className="d-flex"> <p className="mb-1 fw-bold">{link.name} &nbsp; </p> - <a className="mx-2 fst-italic mb-0 text-decoration-none" href={link.link}>{link.link}</a></li>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;
