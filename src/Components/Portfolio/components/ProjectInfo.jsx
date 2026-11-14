import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGooglePlay, faApple } from '@fortawesome/free-brands-svg-icons';
import { ExternalLink } from "lucide-react";

const HighlightEntry = ({ item }) => {
    if (item && typeof item === "object") {
        return (
            <span className="highlight-body">
                {item.label && <strong className="highlight-lead">{item.label}:</strong>}{" "}
                {item.text}
            </span>
        );
    }

    if (typeof item === "string") {
        const colonIdx = item.indexOf(": ");
        if (colonIdx > 0 && colonIdx <= 42) {
            return (
                <span className="highlight-body">
                    <strong className="highlight-lead">{item.slice(0, colonIdx)}:</strong>{" "}
                    {item.slice(colonIdx + 2)}
                </span>
            );
        }
    }

    return <span className="highlight-body">{item}</span>;
};

export const ProjectInfo = ({ project, meta }) => {
    return (
        <div className="project-card-bottom-grid">
            {/* LEFT COLUMN: Overview & Technical Highlights */}
            <div className="project-details-left">
                <span className="spec-section-title">Overview</span>
                <p className="project-desc">{project.description}</p>

                {project.highlights && project.highlights.length > 0 && (
                    <div className="project-highlights-container">
                        <h4 className="highlights-title">Technical Contributions</h4>
                        <ul className="highlights-list">
                            {project.highlights.map((h, i) => (
                                <li key={i} className="highlight-item">
                                    <HighlightEntry item={h} />
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            {/* RIGHT COLUMN: Platforms, Tech Stack, Genres & Actions */}
            <div className="project-details-right">
                {project.platforms && project.platforms.length > 0 && (
                    <div className="spec-group">
                        <span className="spec-label">Platforms</span>
                        <div className="spec-tags">
                            {project.platforms.map((platformName, idx) => (
                                <span key={`p-${idx}`} className="project-tag-badge platform-badge">
                                    {platformName}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {project.tech && project.tech.length > 0 && (
                    <div className="spec-group">
                        <span className="spec-label">Tech Stack</span>
                        <div className="spec-tags">
                            {project.tech.map((techName, idx) => (
                                <span key={`t-${idx}`} className="project-tag-badge tech-badge">
                                    {techName}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {project.genres && project.genres.length > 0 && (
                    <div className="spec-group">
                        <span className="spec-label">Genres</span>
                        <div className="spec-tags">
                            {project.genres.map((genreName, idx) => (
                                <span key={`g-${idx}`} className="project-tag-badge genre-badge">
                                    {genreName}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                <div className="project-actions-stacked">
                    {project.googlePlay && (
                        <a
                            href={project.googlePlay}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-glass-action"
                        >
                            <FontAwesomeIcon icon={faGooglePlay} style={{ marginRight: '8px' }} /> Google Play
                        </a>
                    )}
                    {project.appStore && (
                        <a
                            href={project.appStore}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-glass-action"
                        >
                            <FontAwesomeIcon icon={faApple} style={{ marginRight: '8px', fontSize: '1.2em', marginBottom: '2px' }} /> App Store
                        </a>
                    )}
                    {project.url && !project.url.includes("youtube.com") && !project.url.includes("youtu.be") && !project.googlePlay && !project.appStore && (
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-glass-action"
                        >
                            {meta.buttonText} <ExternalLink size={16} className="action-icon" />
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};
