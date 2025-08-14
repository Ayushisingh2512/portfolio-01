import React, { useEffect, useRef } from "react";
import './ContactsSection.css';
import instagram from "../../assets/instagram.jpeg";
import linkedin from "../../assets/linkedin.jpeg"; // ✅ spelling correct
import github from "../../assets/github.jpeg";

function ContactsSection() {
    const containerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                    } else {
                        entry.target.classList.remove('in-view');
                    }
                });
            },
            { threshold: 0.2 }
        );

        const container = containerRef.current;
        if (container) {
            const items = container.querySelectorAll('.ContactHead h2, .socials h2, .handles');
            items.forEach(item => observer.observe(item));
        }

        return () => {
            if (container) {
                const items = container.querySelectorAll('.ContactHead h2, .socials h2, .handles');
                items.forEach(item => observer.unobserve(item));
            }
        };
    }, []);

    return (
        <div className="ContactsContainer" ref={containerRef}>
            <div className="ContactHead">
                <div id="getin">
                    <h2 className="animated">GET IN</h2>
                </div>
                <div id="touch">
                    <h2 className="animated">TOUCH</h2>
                </div>
                <div className="mail-Text">
                    <p>Connect with me :</p>
                    <a href="mailto:@singhayushi3048@gmail.com">@singhayushi3048@gmail.com</a>
                </div>
            </div>
            <div className="vertical-line"></div>
            <div className="socials">
                <h2 className="social-head animated">Social-Links</h2>
                <ul className="handles-list">
                    <li className="handles animated" id="instagram">
                        <a href="https://www.instagram.com/ayushi_s025?igsh=NTc4MTIwNjQ2YQ==">
                            <img src={instagram} alt="instagram" />
                        </a>
                        <a href="https://www.instagram.com/ayushi_s025?igsh=NTc4MTIwNjQ2YQ=="><p>Instagram</p></a>
                    </li>
                    <li className="handles animated" id="github">
                        <a href="https://github.com/Ayushisingh2512">
                            <img src={github} alt="github" />
                        </a>
                        <a href="https://github.com/Ayushisingh2512"><p>GitHub</p></a>
                    </li>
                    <li className="handles animated" id="linkedin">
                        <a href="https://www.linkedin.com/in/ayushi-singh-9542022a5?/">
                            <img src={linkedin} alt="linkedin" /> 
                        </a>
                        <a href="https://www.linkedin.com/in/ayushi-singh-9542022a5?/"><p>LinkedIn</p></a>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default ContactsSection;