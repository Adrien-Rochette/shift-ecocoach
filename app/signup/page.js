"use client";

import { useState } from "react";

export default function SignupPage() {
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
                <section className="section section--signup" id="signup">
                    <h1>Sign up for the EcoCoach Shift challenge</h1>
                    <p className="section-intro">
                        This sign-up form is a front-end prototype only. It helps us show
                        how students could commit to one week of using AI as an eco-coach,
                        but it does not create any real account and does not store your
                        data.
                    </p>

                    <div className="form-layout">
                        <div className="form-card">
                            <form className="form" onSubmit={handleSubmit}>
                                <div className="field">
                                    <label htmlFor="fullName">Full name</label>
                                    <input
                                        id="fullName"
                                        type="text"
                                        placeholder="First and last name"
                                        required
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="school">
                                        School / programme (engineering, business…)
                                    </label>
                                    <input
                                        id="school"
                                        type="text"
                                        placeholder="Example: ECE Paris, 2nd year"
                                        required
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="city">Campus / city</label>
                                    <input
                                        id="city"
                                        type="text"
                                        placeholder="Example: Paris, Lyon, Rennes…"
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="goal">Main goal for this week</label>
                                    <select id="goal" defaultValue="transport" required>
                                        <option value="transport">
                                            Make my commute and transport greener
                                        </option>
                                        <option value="consumption">
                                            Reduce my impulsive or useless purchases
                                        </option>
                                        <option value="waste">
                                            Cut down my food and energy waste
                                        </option>
                                        <option value="other">
                                            Explore other eco-habits with AI
                                        </option>
                                    </select>
                                </div>

                                <div className="field">
                                    <label htmlFor="aiUse">How often do you already use AI?</label>
                                    <select id="aiUse" defaultValue="daily">
                                        <option value="daily">Every day</option>
                                        <option value="weekly">A few times per week</option>
                                        <option value="rarely">A few times per month</option>
                                        <option value="never">Almost never</option>
                                    </select>
                                </div>

                                <div className="field field--checkbox">
                                    <label>
                                        <input type="checkbox" required />I understand this is a
                                        demo: my answers are not actually stored or used outside
                                        this page.
                                    </label>
                                </div>

                                <div className="form-actions">
                                    <button
                                        type="submit"
                                        className="cta-button cta-button--full"
                                    >
                                        Validate my sign-up (demo)
                                    </button>
                                </div>

                                {submitted && (
                                    <p className="form-success">
                                        Thank you for signing up! For this prototype, nothing is
                                        saved – use the ideas on the home page to coach yourself for
                                        one week.
                                    </p>
                                )}

                                <p className="form-note">
                                    There is no backend, database or e-mail sending here. This
                                    form only simulates the kind of information an AI eco-coach
                                    project could collect.
                                </p>
                            </form>
                        </div>

                        <aside className="form-side">
                            <h2 className="inline-title">How to use this challenge</h2>
                            <p className="inline-note">
                                Choose one main goal, ask your usual AI assistant one eco-
                                question each day, and try one realistic tip in your real life.
                                At the end of the week, note what actually changed.
                            </p>
                            <ul className="bullet-list">
                                <li>Day 1–2: focus on transport and commutes.</li>
                                <li>Day 3–4: question your purchases and deliveries.</li>
                                <li>Day 5–7: reduce food, energy and digital waste.</li>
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
