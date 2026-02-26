import React, { useRef } from 'react';
import './Testimonials.css';

const testimonials = [
    {
        name: "James Wilson",
        designation: "Software Engineer at TechCorp",
        content: "Academix completely transformed my learning journey. The interactive projects helped me grasp complex concepts easily. Highly recommended!",
        avatar: "JW"
    },
    {
        name: "Maria Garcia",
        designation: "Data Analyst",
        content: "The expert instructors bring so much real-world value. I switched careers within 6 months thanks to the structured learning paths.",
        avatar: "MG"
    },
    {
        name: "David Chen",
        designation: "UX Designer",
        content: "Absolutely brilliant platform. The dashboard makes it so easy to track progress, and the design courses are top-notch.",
        avatar: "DC"
    },
    {
        name: "Sarah Jenkins",
        designation: "Computer Science Student",
        content: "The best resource for supplementing university lectures. The interactive coding environment is flawlessly executed.",
        avatar: "SJ"
    }
];

const Testimonials = () => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = direction === 'left' ? -350 : 350;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section id="testimonials" className="section testimonials-section">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">Student <span className="text-gradient">Success Stories</span></h2>
                    <p className="section-subtitle">
                        Don't just take our word for it. Hear from our community members who achieved their goals.
                    </p>
                </div>

                <div className="testimonials-carousel">
                    <button className="carousel-btn prev-btn" onClick={() => scroll('left')}>‹</button>

                    <div className="testimonials-track" ref={scrollRef}>
                        {testimonials.map((test, index) => (
                            <div key={index} className="testimonial-card glass-panel">
                                <div className="quote-icon">"</div>
                                <p className="testimonial-content">{test.content}</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar">{test.avatar}</div>
                                    <div className="author-info">
                                        <h4>{test.name}</h4>
                                        <p>{test.designation}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="carousel-btn next-btn" onClick={() => scroll('right')}>›</button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
