import React from 'react';
import './resume.css';

const Resume = () => {
    return (
        <div className="resume-container">
            <div className="resume-card">
                <header className="header">
                    <h1>Nisharani HR</h1>
                    <p>BCA Student & Machine Learning Enthusiast | gowdanissha@gmail.com | 8050668721</p>
                </header>

                <section className="section section-summary">
                    <h2>Professional Summary</h2>
                    <p>Ambitious BCA student with a passion for machine learning and AI. Experienced in building computer vision solutions, developing web applications, and applying deep learning techniques for real-world problems.</p>
                </section>

                <section className="section">
                    <h2>Projects</h2>
                    <p className="section-subtitle">AI-Based Facial Recognition for Employee Login & Attendance System</p>
                    <ul>
                        <li>Designed end-to-end facial recognition workflow for secure employee authentication and attendance tracking.</li>
                        <li>Implemented React frontend with live camera capture and face matching using AI models.</li>
                        <li>Integrated attendance logging, user profile validation, and real-time status updates for employees.</li>
                    </ul>
                </section>

                <section className="section">
                    <h2>Internship Project</h2>
                    <p className="section-subtitle">Handwritten Digit Recognition using CNN</p>
                    <ul>
                        <li>Built a convolutional neural network using TensorFlow/Keras to recognize handwritten digits from the MNIST dataset.</li>
                        <li>Improved model accuracy with data augmentation, dropout, and regularization techniques.</li>
                        <li>Created an interactive demo to upload digits and display prediction confidence in real time.</li>
                    </ul>
                </section>

                <section className="section">
                    <h2>Experience</h2>
                    <p>Machine Learning Intern at Truyon Technologies (Feb 2026 - Apr 2026)</p>
                    <ul>
                        <li>Developed a handwritten digit recognition CNN using TensorFlow/Keras for high-accuracy classification.</li>
                        <li>Created data augmentation pipelines and hyperparameter tuning to improve model performance.</li>
                        <li>Built an interactive demo and visual report for stakeholders to review model predictions.</li>
                    </ul>
                </section>

                <div className="section-grid">
                    <section className="section compact-section">
                        <h2>Education</h2>
                        <p>Bachelor of Computer Application - Bangalore University</p>
                        <p>Graduated: 2026</p>
                    </section>

                    <section className="section compact-section">
                        <h2>Skills</h2>
                        <ul>
                            <li>React, JavaScript, HTML, CSS</li>
                            <li>Node.js, Express, MongoDB</li>
                            <li>Computer Vision, TensorFlow, Keras</li>
                        </ul>
                    </section>
                </div>

                <section className="section compact-section">
                    <h2>Languages</h2>
                    <ul>
                        <li>English - Fluent</li>
                        <li>Kannada - Native</li>
                        <li>Hindi - Intermediate</li>
                    </ul>
                </section>
            </div>
        </div>
    );
};

export default Resume;

