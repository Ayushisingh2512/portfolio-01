// AboutSection 
import React, { useEffect, useRef } from "react";
import './AboutSection.css'; // Correct the import statement

function AboutSection() {
    // Create refs to store the heading and paragraph elements
    const aboutHeadRef = useRef(null);
    const aboutParagraphRef = useRef(null);

    useEffect(() => {
        const observerOptions = {
            threshold: 0.2 // Trigger when 20% of the element is in view
        };

        const observerCallback = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view'); // Add 'in-view' class when in view
                } else {
                    entry.target.classList.remove('in-view'); // Optional: remove class when out of view
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        // Observe the heading and paragraph
        if (aboutHeadRef.current) observer.observe(aboutHeadRef.current);
        if (aboutParagraphRef.current) observer.observe(aboutParagraphRef.current);

        // Cleanup observer on component unmount
        return () => {
            if (aboutHeadRef.current) observer.unobserve(aboutHeadRef.current);
            if (aboutParagraphRef.current) observer.unobserve(aboutParagraphRef.current);
        };
    }, []);

    return (
        <>
            <div className="AboutContainer">
                <h1 ref={aboutHeadRef} className="AboutHead">About</h1>
                <p ref={aboutParagraphRef} className="AboutParagraph">
                  I am a passionate Computer Science student with a strong interest in web development, machine learning, and solving real-world problems through technology. I enjoy learning new tools and applying my skills to impactful projects.
                </p> 
            </div>
        </>
    );
}

export default AboutSection;