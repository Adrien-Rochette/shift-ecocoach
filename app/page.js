"use client";

import { useState } from "react";

export default function HomePage() {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);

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
                {/* HERO / LANDING */}
                <section className="hero" id="home">
                    <div className="hero-text">
                        <p className="eyebrow">AI for sustainable student life</p>
                        <h1>Same AI, greener life.</h1>
                        <p className="hero-lead">
                            Turn the AI you already use into a personal eco-coach that helps
                            you act where it matters most: how you move, what you buy, and
                            what you waste.
                        </p>

                        <ul className="hero-list">
                            <li>
                                <span className="dot" />
                                <span>
                  <strong>Move cleaner</strong> – plan routes with more walking,
                  cycling and public transport, fewer solo car trips.
                </span>
                            </li>
                            <li>
                                <span className="dot" />
                                <span>
                  <strong>Buy smarter</strong> – ask AI before you buy:
                  second-hand, shared, repaired instead of “buy and throw”.
                </span>
                            </li>
                            <li>
                                <span className="dot" />
                                <span>
                  <strong>Waste less</strong> – plan meals and routines to avoid
                  food in the bin and energy running for nothing.
                </span>
                            </li>
                        </ul>

                        <div className="hero-cta-row">
                            <a href="/signup" className="cta-button">
                                Start the 1-week eco-coach trial
                            </a>
                            <a href="/contact" className="secondary-button">
                                Contact the team
                            </a>
                            <p className="cta-caption">
                                AI can guide you, but you choose to act.
                            </p>
                        </div>
                    </div>

                    <div className="hero-video">
                        <video
                            className="video"
                            src="/hero-video.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            controls
                        />
                    </div>
                </section>

                {/* ABOUT */}
                <section className="section section--about" id="about">
                    <h2>What is the EcoCoach Shift project?</h2>
                    <p className="section-intro">
                        Many students care about the planet but feel lost or powerless. They
                        do not know where to start, or think individual actions are too
                        small. At the same time, they already use AI or digital tools every
                        day. EcoCoach Shift turns that same AI into a simple{" "}
                        <strong>eco-coach</strong> for your everyday student life.
                    </p>

                    <div className="feature-grid">
                        <article className="feature-card">
                            <p className="feature-label">Priority 1 · Transport</p>
                            <h3>Move cleaner first</h3>
                            <p>
                                Let AI help you rethink your commute: combine classes and
                                errands, avoid useless round trips, and test alternatives like
                                walking, cycling, public transport or car-sharing.
                            </p>
                        </article>

                        <article className="feature-card">
                            <p className="feature-label">Priority 2 · Consumption</p>
                            <h3>Buy less, choose better</h3>
                            <p>
                                Before you click “order”, ask AI: Is there a cheaper, greener
                                option? It can suggest second-hand, borrowing from friends, or
                                repairing instead of replacing.
                            </p>
                        </article>

                        <article className="feature-card">
                            <p className="feature-label">Priority 3 · Waste</p>
                            <h3>Waste less, without guilt</h3>
                            <p>
                                Use AI to plan simple meals, share portions at the cafeteria,
                                and set reminders to turn things off: no more food forgotten in
                                the fridge or energy left running for nothing.
                            </p>
                        </article>
                    </div>

                    <div className="about-note">
                        <h3>AI as a coach, not a boss</h3>
                        <p>
                            The goal is not to let AI decide for you. Instead, you keep the
                            responsibility and the final decision. AI helps you see options,
                            compare impacts and make small, realistic changes that fit your
                            life as a student.
                        </p>
                    </div>

                    <div className="team">
                        <h3>Project team</h3>
                        <ul className="team-list">
                            <li>
                                <span className="team-name">Adrien Rochette</span> – project
                                coordinator & ethics / critical report
                            </li>
                            <li>
                                <span className="team-name">Julien Seyeux</span> – content lead
                                (messages, slogans, text)
                            </li>
                            <li>
                                <span className="team-name">Malo Ravallec</span> – visual lead
                                (poster, design, memes)
                            </li>
                            <li>
                                <span className="team-name">Imad Sahih</span> – audio / video
                                lead (spot, editing)
                            </li>
                        </ul>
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
