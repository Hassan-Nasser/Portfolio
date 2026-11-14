import React, { useState, useMemo, useEffect, useRef } from "react";
import "./MainContent.scss";
import { Home, CAREER_SNAPSHOT } from '../Home/Home';
import { Experience } from '../Experience/Experience';
import Portfolio from '../Portfolio/Portfolio';
import { sortedAllProjects } from "../Portfolio/utils/projectSorting";
import { FolderGit2, Briefcase, X } from "lucide-react";

export function MainContent() {
    const [activeRightTab, setActiveRightTab] = useState("projects");
    const [selectedStudioId, setSelectedStudioId] = useState(null);
    const stageRef = useRef(null);

    const activeStudio = useMemo(
        () => CAREER_SNAPSHOT.find((s) => s.id === selectedStudioId) || null,
        [selectedStudioId]
    );

    const studioFilteredProjects = useMemo(() => {
        if (!activeStudio) return undefined;
        return sortedAllProjects.filter(
            (p) =>
                activeStudio.projectIds.includes(p.id) ||
                activeStudio.projectIds.includes(p.name)
        );
    }, [activeStudio]);

    const handleSwitchTab = (nextTab, { scrollToStage = false } = {}) => {
        setActiveRightTab(nextTab);
        if (scrollToStage) {
            setTimeout(() => {
                const el = stageRef.current;
                if (!el) return;
                const stageTop = el.getBoundingClientRect().top + window.scrollY;
                const isStackedLayout = window.innerWidth < 1140;
                if (isStackedLayout || window.scrollY > stageTop) {
                    window.scrollTo({ top: Math.max(0, stageTop - 16), behavior: "smooth" });
                }
            }, 60);
        }
    };

    const handleSelectStudio = (studioId) => {
        setSelectedStudioId(studioId);
        if (studioId) {
            handleSwitchTab("projects", { scrollToStage: true });
        }
    };

    useEffect(() => {
        const handleScrollToProject = (e) => {
            const rowId = e.detail;
            setSelectedStudioId(null);
            setActiveRightTab("projects");
            setTimeout(() => {
                const el = document.getElementById(rowId);
                if (el) {
                    const y = el.getBoundingClientRect().top + window.scrollY - 24;
                    window.scrollTo({ top: y, behavior: "smooth" });
                }
            }, 180);
        };

        window.addEventListener("scrollToProject", handleScrollToProject);
        return () => window.removeEventListener("scrollToProject", handleScrollToProject);
    }, []);

    return (
        <div className="onepage-portfolio-shell">
            <div className="onepage-portfolio-grid">
                {/* LEFT 1/3 STICKY PROFILE, EXPERIENCE & CONTACT RAIL */}
                <div className="onepage-left-rail">
                    <Home
                        activeRightTab={activeRightTab}
                        setActiveRightTab={(tab) => handleSwitchTab(tab, { scrollToStage: true })}
                        selectedStudioId={selectedStudioId}
                        onSelectStudio={handleSelectStudio}
                    />
                </div>

                {/* RIGHT 2/3+ MAIN SHOWCASE STAGE */}
                <main className="onepage-right-stage" ref={stageRef}>
                    <div className="stage-header-bar">
                        <div className="stage-title-area">
                            <div className="stage-title-row">
                                <h2 className="projects-section-title">
                                    {activeRightTab === "projects"
                                        ? "PROJECTS I'VE WORKED ON"
                                        : "MY EXPERIENCE"}
                                </h2>
                                {activeStudio && activeRightTab === "projects" && (
                                    <button
                                        type="button"
                                        className="studio-filter-badge"
                                        onClick={() => setSelectedStudioId(null)}
                                    >
                                        <span>{activeStudio.company}</span>
                                        <X size={14} />
                                    </button>
                                )}
                            </div>
                            <div className="title-glow-bar stage-glow-bar"></div>
                        </div>

                        <div className="stage-switcher-actions">
                            <button
                                type="button"
                                className={`btn-stage-switch ${
                                    activeRightTab === "projects" ? "active" : ""
                                }`}
                                onClick={() => handleSwitchTab("projects")}
                            >
                                <FolderGit2 size={16} className="switch-icon" />
                                <span>PROJECTS</span>
                            </button>
                            <button
                                type="button"
                                className={`btn-stage-switch btn-stage-exp ${
                                    activeRightTab === "experience" ? "active" : ""
                                }`}
                                onClick={() => handleSwitchTab("experience")}
                            >
                                <Briefcase size={16} className="switch-icon" />
                                <span>FULL EXPERIENCE</span>
                            </button>
                        </div>
                    </div>

                    <div className="stage-body-content">
                        {activeRightTab === "projects" ? (
                            <Portfolio projectsData={studioFilteredProjects} />
                        ) : (
                            <Experience />
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
