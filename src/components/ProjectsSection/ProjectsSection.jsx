import React, { useEffect, useState } from "react";
import './ProjectsSection.css';
import jobportalVid from '../../assets/videos/jobportal.mp4';
import lnkSnipVid from '../../assets/videos/lnksnip.mp4';
// import arrowDownImg from '../../assets/arrowdown.png';

const ProjectsSection = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const projectNames = document.querySelectorAll('.ProjectNames');
        const videoContainer = document.querySelector('.VideoContainer');
        const videoElement = document.getElementById('project-video');
        const videoSource = document.getElementById('video-source');

        const handleMouseEnter = (event) => {
            if (!isMobile) {
                const videoFile = event.target.parentElement.getAttribute('data-video');
                videoSource.src = videoFile;
                videoElement.load();
                videoContainer.classList.add('active');
            }
        };

        const handleMouseLeave = () => {
            if (!isMobile) {
                videoContainer.classList.remove('active');
            }
        };

        const handleClick = (event) => {
            if (isMobile) {
                const videoFile = event.target.parentElement.getAttribute('data-video');
                videoSource.src = videoFile;
                videoElement.load();
                videoContainer.classList.toggle('active');
            }
        };

        projectNames.forEach(item => {
            if (isMobile) {
                item.addEventListener('click', handleClick);
            } else {
                item.addEventListener('mouseenter', handleMouseEnter);
                item.addEventListener('mouseleave', handleMouseLeave);
            }
        });

        // Close video when clicking outside on mobile
        const handleOutsideClick = (event) => {
            if (isMobile && !event.target.closest(".VideoContainer") && !event.target.classList.contains("ProjectNames")) {
                videoContainer.classList.remove("active");
            }
        };
        document.addEventListener("click", handleOutsideClick);

        // Cleanup event listeners on component unmount
        return () => {
            projectNames.forEach(item => {
                item.removeEventListener('mouseenter', handleMouseEnter);
                item.removeEventListener('mouseleave', handleMouseLeave);
                item.removeEventListener('click', handleClick);
            });
            document.removeEventListener("click", handleOutsideClick);
        };
    }, [isMobile]); // Re-run effect when screen size changes

    // Update isMobile state on resize
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="ProjectSection">
            <div className="ProjectHead">
                <h2>Projects</h2><img
  src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Iconic_arrow_down.svg/1024px-Iconic_arrow_down.svg.png"
  alt="Arrow Down"
  style={{ width: "40px", height: "40px" }}
/>
            </div>

            <div className="ProjectContainer">
                <ul className="ProjectList">
                    <li className="Projects">
                        <h2 className="ProjectNames" id="Project1">Face Recognition</h2>
                        <span className="projectText">The <a href="#">Face Recognition </a>It works by analyzing patterns in a ’s face and matching them with stored images in a database.
                        </span>
                    </li>
                    <li className="Projects">
                        <h2 className="ProjectNames" id="Project2">Fake News Detection</h2>
                        <span className="projectText">The <a href="#">Fake News Detection</a> It helps promote reliable content by analyzing text patterns, sources, and credibility of news articles.
                        </span>
                    </li>
                    
                </ul>
                <div className="hoverInfo">
                    <h2>Hover over the project names to get a preview! or click on the links to visit page.</h2>
                </div>

                <div className="VideoContainer">
                    <video id="project-video" width="400" autoPlay muted loop>
                        <source src="lnksnipVid.mp4" id="video-source" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>
        </div>
    );
};

export default ProjectsSection;
