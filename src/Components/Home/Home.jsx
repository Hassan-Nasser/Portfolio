import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, FileText, Loader2, Mail, Phone, MapPin, Briefcase, FolderGit2, Download, ExternalLink } from 'lucide-react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin, faUpwork, faYoutube } from "@fortawesome/free-brands-svg-icons";
import './Home.scss';
import profilePic from '../../images/profile-Picture.jpg';
import unityIcon from '../../images/icons/Unity.png';
import unrealIcon from '../../images/icons/Unreal.png';

export const CAREER_SNAPSHOT = [
    {
        id: "appventure",
        period: "Feb 2025 — Aug 2026",
        role: "Senior Unity Developer",
        company: "Appventure Studio",
        highlight: "Cryptogram (~500 levels), Candy Triple Match, Gun Flip & Projectile System",
        projectIds: ["Cryptogram", "Candy Match", "Gun Flip", "Projectile System"]
    },
    {
        id: "upwork",
        period: "Dec 2022 — Jan 2025",
        role: "Senior Game Developer & Software Engineer",
        company: "Independent Developer (Upwork & Direct Clients)",
        highlight: "4X ECS MMO, Arena Rumble, Virtual Shopping VR, Void Rift & 6+ WebGL titles",
        projectIds: ["Arena Rumble", "Virtual Shopping Town", "Void Rift", "Ball Multiplier", "Guess Their Answers", "Hyper-Casual Games"]
    },
    {
        id: "chrono",
        period: "Dec 2021 — Nov 2022",
        role: "Senior Game Developer",
        company: "Chrono Games",
        highlight: "Forest Knight · 150K+ downloads · 70%+ AWS cost cut · 600MB → 100MB build",
        projectIds: ["Forest Knight"]
    },
    {
        id: "front-tech",
        period: "Aug 2021 — Sep 2022",
        role: "Senior Game Developer (Part-time from Dec 2021)",
        company: "Front Tech, LLC",
        highlight: "Directed Millionaire Deal launch (<130MB build · 90 collectible cards)",
        projectIds: ["Millionaire Deal"]
    },
    {
        id: "alamat",
        period: "Mar 2020 — Jul 2021",
        role: "Intermediate Unity Developer",
        company: "Alamat.tech",
        highlight: "Millionaire Deal Photon multiplayer, Firebase store & card packs",
        projectIds: ["Millionaire Deal"]
    },
    {
        id: "dasa",
        period: "Mar 2019 — Feb 2020",
        role: "Junior Unity Developer",
        company: "DASA Studios",
        highlight: "Multi-game online parlor hub, Photon matchmaking & custom backend",
        projectIds: []
    },
    {
        id: "nasnav",
        period: "Jun 2017 — Oct 2018",
        role: "Junior Unity Developer",
        company: "NasNav",
        highlight: "3D Web/AR/VR House Designer & 360° virtual showroom",
        projectIds: ["House Designer", "In & Out AR Tour"]
    }
];

export const TECHNICAL_SKILLS = [
    {
        category: "Code & Arch",
        skills: ["C#", "C++", "DOTS / ECS", "Zenject (DI)", "SOLID", "Editor Tooling"]
    },
    {
        category: "Netcode",
        skills: ["Mirror", "Photon SDKs", "Unity Netcode", "Dedicated Servers"]
    },
    {
        category: "Backend",
        skills: ["PlayFab", "Firebase", "AWS / GameLift", "REST APIs", "Server-Validated IAP"]
    },
    {
        category: "Platforms",
        skills: ["Android", "iOS", "WebGL", "VR / AR"]
    },
    {
        category: "Optimize",
        skills: ["Addressables", "Unity Profiler", "Occlusion Culling", "Pooling"]
    },
    {
        category: "Workflow",
        skills: ["Git", "GitHub Actions", "Cloud Build", "CI/CD", "Jira", "Agile", "Live Ops"]
    }
];

const Portrait = () => (
    <div className="portrait-wrapper animate-zoom-in">
        <div className="portrait-slab">
            <div className="image-area" style={{ "--glitch-img": `url("${profilePic}")` }}>
                <img
                    src={profilePic}
                    alt="Hassan Nasser"
                    className="profile-avatar"
                    fetchpriority="high"
                />
            </div>
        </div>
    </div>
);

const yearsSince = (start, min = 0) => {
    const now = new Date();
    let years = now.getFullYear() - start.getFullYear();
    if (now.getMonth() < start.getMonth() || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())) {
        years--;
    }
    return Math.max(min, years);
};

export function Home({
    activeRightTab = "projects",
    setActiveRightTab,
    selectedStudioId = null,
    onSelectStudio
}) {
    const resumeUrl = "/Hassan_Nasser.pdf";
    const [isResumeOpen, setIsResumeOpen] = useState(false);
    const [isPdfLoaded, setIsPdfLoaded] = useState(false);

    const handleOpenResume = () => {
        setIsPdfLoaded(false);
        setIsResumeOpen(true);
    };

    useEffect(() => {
        if (!isResumeOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setIsResumeOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isResumeOpen]);

    const unityYears = useMemo(() => yearsSince(new Date(2017, 5, 1)), []);
    const unrealYears = useMemo(() => yearsSince(new Date(2024, 0, 1), 1), []);

    return (
        <aside id="home" className="header-manifest sidebar-manifest">
            <div className="manifest-grid">

                {/* ── 01 PROFILE IDENTITY ───────────────────────── */}
                <section className="rail-section rail-identity">
                    <div className="sidebar-identity-top">
                        <Portrait />

                        <div className="sidebar-identity-text">
                            <div className="name-group animate-fade-in-left">
                                <h1 className="name-title single-line-name">
                                    <span className="first-name">HASSAN</span>
                                    <span className="last-name">NASSER</span>
                                </h1>
                            </div>

                            <p className="role-subtitle animate-fade-in-left">
                                Senior Unity Developer · Multiplayer &amp; Gameplay Engineering
                            </p>
                        </div>
                    </div>

                    <div className="telemetry-hud-bar animate-fade-in-left" aria-label="Career Highlights">
                        <div className="telemetry-cell">
                            <span className="telemetry-value">{unityYears}+ YRS</span>
                            <span className="telemetry-label">EXPERIENCE</span>
                        </div>
                        <div className="telemetry-cell">
                            <span className="telemetry-value">30+</span>
                            <span className="telemetry-label">TITLES BUILT</span>
                        </div>
                        <div className="telemetry-cell">
                            <span className="telemetry-value">150K+</span>
                            <span className="telemetry-label">DOWNLOADS</span>
                        </div>
                    </div>

                    <p className="rail-intro animate-fade-in-left">
                        Architecting server-authoritative netcode, DOTS/ECS systems, and custom editor pipelines across Mobile, WebGL, and VR/AR.
                    </p>
                </section>

                {/* ── 02 SPEC SHEET + ACTIONS ───────────────── */}
                <section className="rail-section rail-specs animate-fade-in-left">
                    <div className="dev-experience">
                        <div className="exp-item">
                            <img src={unityIcon} alt="Unity" className="exp-icon-large" />
                            <span className="exp-text">Unity</span>
                            <span className="exp-badge">{unityYears}+ Yrs</span>
                        </div>
                        <div className="exp-item">
                            <img src={unrealIcon} alt="Unreal" className="exp-icon-large" />
                            <span className="exp-text">Unreal</span>
                            <span className="exp-badge">{unrealYears}+ Yrs</span>
                        </div>
                    </div>

                    <div className="action-buttons">
                        <button type="button" className="btn-glass-portal btn-resume btn-resume-full" onClick={handleOpenResume}>
                            VIEW RESUME / CV <FileText size={15} className="btn-arrow" />
                        </button>
                    </div>
                </section>

                {/* ── 03 TECHNICAL ARSENAL (SKILLS MATRIX) ────── */}
                <section className="rail-section sidebar-skills-panel animate-fade-in-left">
                    <div className="rail-label">
                        <span className="rail-label-text">Technical Arsenal</span>
                    </div>

                    <dl className="skills-spec-list">
                        {TECHNICAL_SKILLS.map((group) => (
                            <div key={group.category} className="skills-spec-row">
                                <dt className="skills-spec-label">{group.category}</dt>
                                <dd className="skills-spec-values">
                                    <span className="skills-inline">
                                        {group.skills.map((skill) => (
                                            <span key={skill} className="skills-item">{skill}</span>
                                        ))}
                                    </span>
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <button
                        type="button"
                        className="btn-switch-to-timeline"
                        onClick={() =>
                            setActiveRightTab &&
                            setActiveRightTab(activeRightTab === "experience" ? "projects" : "experience")
                        }
                    >
                        {activeRightTab === "experience" ? (
                            <>
                                <span>VIEW FEATURED PROJECTS</span>
                                <FolderGit2 size={13} className="btn-exp-icon" />
                            </>
                        ) : (
                            <>
                                <span>VIEW FULL CAREER TIMELINE</span>
                                <Briefcase size={13} className="btn-exp-icon" />
                            </>
                        )}
                    </button>
                </section>

                {/* ── 04 CONTACT & SOCIALS ─────────────────────── */}
                <section className="rail-section sidebar-contact-panel">
                    <div className="sidebar-contact-links">
                        <a href="mailto:hassan.nasser.dev@gmail.com" className="sidebar-contact-link">
                            <Mail size={13} className="pill-icon" />
                            <span>hassan.nasser.dev@gmail.com</span>
                        </a>
                        <a href="tel:+201065622685" className="sidebar-contact-link">
                            <Phone size={13} className="pill-icon" />
                            <span>+20 106 562 2685</span>
                        </a>
                        <span className="sidebar-contact-link sidebar-location">
                            <MapPin size={13} className="pill-icon" />
                            <span>Cairo, Egypt · Open to Remote</span>
                        </span>
                    </div>

                    <div className="sidebar-socials">
                        <a href="https://www.linkedin.com/in/hassan-naser/" target="_blank" rel="noreferrer" className="contact-social-link" aria-label="LinkedIn">
                            <FontAwesomeIcon icon={faLinkedin} />
                        </a>
                        <a href="https://youtube.com/c/HassanNasserMohamed" target="_blank" rel="noreferrer" className="contact-social-link" aria-label="YouTube">
                            <FontAwesomeIcon icon={faYoutube} />
                        </a>
                        <a href="https://www.upwork.com/freelancers/~017d4614eebf0e118c" target="_blank" rel="noreferrer" className="contact-social-link" aria-label="Upwork">
                            <FontAwesomeIcon icon={faUpwork} />
                        </a>
                        <a href="https://www.github.com/Hassan-Nasser" target="_blank" rel="noreferrer" className="contact-social-link" aria-label="GitHub">
                            <FontAwesomeIcon icon={faGithub} />
                        </a>
                    </div>
                </section>

            </div>

            {isResumeOpen && resumeUrl && createPortal(
                <div
                    className="resume-modal-overlay"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Resume preview"
                    onClick={() => setIsResumeOpen(false)}
                >
                    <button
                        type="button"
                        className="resume-close-btn-outside"
                        aria-label="Close resume preview"
                        onClick={() => setIsResumeOpen(false)}
                    >
                        <X size={28} />
                    </button>

                    {!isPdfLoaded && (
                        <div className="resume-loader">
                            <Loader2 size={48} className="spinner" />
                        </div>
                    )}

                    <div
                        className={`resume-modal-content ${isPdfLoaded ? 'animate-zoom-in' : 'hidden-state'}`}
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="resume-mobile-actions">
                            <a
                                href={resumeUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="resume-mobile-btn"
                            >
                                <ExternalLink size={14} />
                                <span>Open Full PDF</span>
                            </a>
                            <a
                                href={resumeUrl}
                                download="Hassan_Nasser.pdf"
                                className="resume-mobile-btn resume-mobile-btn--primary"
                            >
                                <Download size={14} />
                                <span>Download CV</span>
                            </a>
                        </div>
                        <iframe
                            className="resume-iframe"
                            src={`${resumeUrl}#navpanes=0&view=FitH`}
                            title="Hassan Nasser Resume PDF"
                            onLoad={() => setIsPdfLoaded(true)}
                        />
                    </div>
                </div>,
                document.body
            )}
        </aside>
    );
}
