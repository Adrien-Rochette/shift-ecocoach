"use client";

import { useState } from "react";

export default function ContactPage() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="page">
            <header className="header">
                <div className="logo">
                    EcoCoach <span className="logo-mark">Shift</span>
                </div>

                <button
                    className={`burger ${menuOpen ? "burger--open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                >
                    <span />
                    <span />
                    <span />
                </button>

                <nav className={`nav ${menuOpen ? "nav--open" : ""}`}>
                    <a href="/" onClick={closeMenu}>
                        Home
                    </a>
                    <a href="/#about" onClick={closeMenu}>
                        About
                    </a>
                    <a href="/contact" onClick={closeMenu}>
                        Contact
                    </a>
                    <a href="/signup" onClick={closeMenu}>
                        Sign up
                    </a>
                </nav>
            </header>

            <main className="main">
                <section className="section section--contact-page" id="contact">
                    <h1>Contact the EcoCoach Shift team</h1>
                    <p className="section-intro">
                        This contact form is a demo only: it helps us show how AI can be
                        used as an eco-coach, but no data is stored or sent. You can still
                        fill it in and “submit” it to see the confirmation message.
                    </p>

                    <div className="form-layout">
                        <div className="form-card">
                            <form className="form" onSubmit={handleSubmit}>
                                <div className="field">
                                    <label htmlFor="name">Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        placeholder="First and last name"
                                        required
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        required
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="subject">Subject (optional)</label>
                                    <input
                                        id="subject"
                                        type="text"
                                        placeholder="Question, feedback, collaboration..."
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        placeholder="Tell us how you would use an AI eco-coach on your campus."
                                        required
                                    />
                                </div>

                                <div className="form-actions">
                                    <button
                                        type="submit"
                                        className="cta-button cta-button--full"
                                    >
                                        Send message (demo only)
                                    </button>
                                </div>

                                {submitted && (
                                    <p className="form-success">
                                        Thank you! This is a prototype: your message has not been
                                        sent or stored anywhere.
                                    </p>
                                )}

                                <p className="form-note">
                                    This form runs entirely in your browser. It is here to support
                                    the pedagogical project on AI and sustainability.
                                </p>
                            </form>
                        </div>

                        <aside className="form-side">
                            <h2 className="inline-title">Who is behind EcoCoach Shift?</h2>
                            <p className="inline-note">
                                EcoCoach Shift is a student project on “AI for sustainable
                                student life”. We explore how AI can coach everyday habits while
                                keeping humans responsible for final decisions.
                            </p>
                            <ul className="bullet-list">
                                <li>Target audience: 18–25 year-old students in France.</li>
                                <li>
                                    Focus: transport, over-consumption, and waste on and around
                                    campus.
                                </li>
                                <li>
                                    Tools: AI assistants, simple prompts, and real-life feedback
                                    from students.
                                </li>
                            </ul>
                        </aside>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <p>
                    © {new Date().getFullYear()} EcoCoach Shift. Same AI, greener life.
                </p>
            </footer>
        </div>
    );
}
