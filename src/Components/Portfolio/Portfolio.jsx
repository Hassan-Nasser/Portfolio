import React, { useEffect } from "react";
import "./Portfolio.scss";
import { ProjectRow } from "./components/ProjectRow";
import { sortedAllProjects } from "./utils/projectSorting";

const Portfolio = ({ projectsData }) => {
    const displayProjects = projectsData || sortedAllProjects;

    useEffect(() => {
        const scrollToProject = (rowId) => {
            setTimeout(() => {
                const el = document.getElementById(rowId);
                if (el) {
                    const y = el.getBoundingClientRect().top + window.scrollY - 24;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                }
            }, 150);
        };

        const handleCustomScroll = (e) => {
            scrollToProject(e.detail);
        };

        const handleHashChange = () => {
            if (window.location.hash.startsWith('#project-')) {
                scrollToProject(window.location.hash.slice(1));
            }
        };

        handleHashChange();
        window.addEventListener('hashchange', handleHashChange);
        window.addEventListener('scrollToProject', handleCustomScroll);
        return () => {
            window.removeEventListener('hashchange', handleHashChange);
            window.removeEventListener('scrollToProject', handleCustomScroll);
        };
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    el.classList.remove("reveal-hidden");
                    el.classList.add("revealed");

                    const handleTransitionEnd = (e) => {
                        if (e.target === el && (e.propertyName === 'opacity' || e.propertyName === 'transform')) {
                            el.style.willChange = 'auto';
                            el.removeEventListener('transitionend', handleTransitionEnd);
                        }
                        if (e.target.classList.contains('project-media-side') && (e.propertyName === 'opacity' || e.propertyName === 'transform')) {
                            e.target.style.willChange = 'auto';
                            e.target.removeEventListener('transitionend', handleTransitionEnd);
                        }
                    };
                    el.addEventListener('transitionend', handleTransitionEnd);

                    const mediaSide = el.querySelector('.project-media-side');
                    if (mediaSide) {
                        mediaSide.addEventListener('transitionend', handleTransitionEnd);
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: "0px 0px -20px 0px"
        });

        const timeoutId = setTimeout(() => {
            const rows = document.querySelectorAll('.project-row.reveal-hidden');
            rows.forEach(row => {
                if (row.style.visibility === 'hidden') return;
                observer.observe(row);
            });

            rows.forEach(row => {
                if (row.style.visibility === 'hidden') return;
                const rect = row.getBoundingClientRect();
                if (rect.top < window.innerHeight - 40) {
                    row.classList.remove("reveal-hidden");
                    row.classList.add("revealed");
                    observer.unobserve(row);
                }
            });
        }, 60);

        return () => {
            clearTimeout(timeoutId);
            observer.disconnect();
        };
    }, [displayProjects]);

    return (
        <div id="portfolio" className="portfolio-section">
            <div className="projects-list-container" style={{ position: 'relative' }}>
                {displayProjects.map((project, index) => {
                    const isLastVisible = index === displayProjects.length - 1;
                    return (
                        <ProjectRow
                            key={project.id || project.name || index}
                            initialProject={project}
                            index={index}
                            isVisible={true}
                            isLastVisible={isLastVisible}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default Portfolio;
