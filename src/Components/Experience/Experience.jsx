import React, { useEffect, useRef } from "react";
import "./Experience.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays } from "@fortawesome/free-regular-svg-icons";

import inOutTourData from "../../data/projects/in___out_ar_tour.json";
import houseDesignerData from "../../data/projects/house_designer.json";
import millionaireDealData from "../../data/projects/millionaire_deal.json";
import forestKnightData from "../../data/projects/forest_knight.json";
import arenaRumbleData from "../../data/projects/arena_rumble.json";
import virtualShoppingData from "../../data/projects/virtual_shopping_town.json";
import cryptogramData from "../../data/projects/cryptogram.json";
import projectileSystemData from "../../data/projects/projectile_system.json";
import candyMatchData from "../../data/projects/candy_match.json";
import amrbData from "../../data/projects/a_m_r_b.json";
import ballMultiplierData from "../../data/projects/ball_multiplier.json";
import guessTheirAnswersData from "../../data/projects/guess_their_answers.json";
import hyperCasualGamesData from "../../data/projects/hyper_casual_games_collection.json";
import voidRiftData from "../../data/projects/void_rift.json";
import gunFlipData from "../../data/projects/gun_flip.json";

export function Experience(props) {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const items = section.querySelectorAll('.timeline-item');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.remove("reveal-hidden");
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.05,
                rootMargin: "0px 0px -20px 0px"
            }
        );

        items.forEach(item => observer.observe(item));

        return () => {
            observer.disconnect();
        };
    }, []);

    const handleProjectClick = (e, rowId) => {
        e.preventDefault();
        window.history.pushState(null, "", `/#${rowId}`);
        window.dispatchEvent(new CustomEvent("scrollToProject", { detail: rowId }));
    };

    const ProjectLinks = ({ projects }) => {
        if (!projects || projects.length === 0) return null;
        return (
            <div className="timeline-projects">
                <span className="projects-label">Projects:</span>
                {projects.map((project, index) => {
                    const rowId = `project-${(project.id || project.name).replace(/\s+/g, '-').toLowerCase()}`;
                    return (
                        <a
                            key={index}
                            href={`/#${rowId}`}
                            onClick={(e) => handleProjectClick(e, rowId)}
                            className="timeline-project-link"
                        >
                            {project.id || project.name}
                        </a>
                    );
                })}
            </div>
        );
    };

    return (
        <div id="experience" className="experience-section" ref={sectionRef}>
            <div className="experience-stage-card">
                <div className="experience-timeline">
                    <div className="timeline-track"></div>

                            <div className="timeline-item reveal-hidden">
                                <div className="timeline-marker"></div>
                                <div className="timeline-card">
                                    <div className="timeline-card-header">
                                        <div className="timeline-card-meta-row">
                                            <span className="timeline-company">
                                                <strong className="company-name">Appventure Studio</strong>
                                                <span className="company-context">Contract · Remote</span>
                                            </span>
                                            <div className="timeline-time">
                                                <FontAwesomeIcon icon={faCalendarDays} />
                                                <span>Feb 2025 – Aug 2026</span>
                                            </div>
                                        </div>
                                        <h3 className="timeline-job-title">Senior Unity Developer</h3>
                                    </div>
                                    <p className="timeline-description">
                                        Spearheaded technical development across multiple commercial mobile titles and engineered reusable studio frameworks bridging rapid prototyping with production performance.
                                    </p>
                                    <ul className="timeline-bullets">
                                        <li className="timeline-bullet-item">
                                            <span className="timeline-project-name">Cryptogram:</span>
                                            Shipped globally on Google Play and App Store with nearly 500 levels across three languages. Built Unity Editor authoring tools, an algorithmic cipher engine, adaptive hints, a memory-lean JSON quote pipeline, and a procedural quote-puzzle generator designed to scale to thousands more levels across difficulty tiers, boss stages, daily challenges, and themed hard challenges.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <span className="timeline-project-name">Candy Triple Match (Pre-release):</span>
                                            Developed a 3D triple-match puzzle game featuring custom volumetric grid detection, physics-based matching triggers, and modular ScriptableObject power-up presets optimized for dense levels.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <span className="timeline-project-name">Gun Flip (Pre-release):</span>
                                            Led development of a 3D physics arcade shooter with randomized levels, recoil locomotion, procedural ragdoll combat, and destructible environments, targeting 60 FPS on lower-tier mobile devices using zero-allocation object pooling.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <span className="timeline-project-name">Projectile System:</span>
                                            Built a modular Unity Editor toolkit for 2D and 3D projectiles featuring multi-bounce physics trajectories, real-time visualization, and custom Inspector/Editor windows so designers can configure behavior without code.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <span className="timeline-project-name">Studio Framework &amp; CI/CD:</span>
                                            Integrated the studio&apos;s custom Unity framework, internal Editor tools, and CI/CD pipelines across new titles while rapidly prototyping hypercasual and puzzle mechanics.
                                        </li>
                                    </ul>
                                    <ProjectLinks projects={[cryptogramData, candyMatchData, gunFlipData, projectileSystemData]} />
                                </div>
                            </div>

                            <div className="timeline-item reveal-hidden">
                                <div className="timeline-marker"></div>
                                <div className="timeline-card">
                                    <div className="timeline-card-header">
                                        <div className="timeline-card-meta-row">
                                            <span className="timeline-company">
                                                <strong className="company-name">Independent Developer</strong>
                                                <span className="company-context">Upwork &amp; Direct Clients · Remote</span>
                                            </span>
                                            <div className="timeline-time">
                                                <FontAwesomeIcon icon={faCalendarDays} />
                                                <span>Dec 2022 – Jan 2025</span>
                                            </div>
                                        </div>
                                        <h3 className="timeline-job-title">Senior Game Developer &amp; Software Engineer</h3>
                                    </div>
                                    <p className="timeline-description">
                                        Partnered with international studios and startups to architect high-concurrency multiplayer infrastructure, real-time spatial applications, and commercial game releases.
                                    </p>

                                    <div className="timeline-subsections">
                                        <div className="timeline-subsection">
                                            <h4 className="timeline-subsection-title">Highpolar Software</h4>
                                            <p className="timeline-subsection-desc">
                                                Spearheaded multiplayer architecture, spatial commerce engineering, and code quality across live Unity client titles.
                                            </p>
                                            <ul className="timeline-bullets">
                                                <li className="timeline-bullet-item">
                                                    <span className="timeline-project-name">Warrior Heroes (Arena Rumble):</span>
                                                    Built a multiplayer Unity card game (Mirror, AWS) with tactical combat, progression systems, IAP, and server-validated loot chests; overhauled sprite-sheet packing to cut memory footprint by 40% on low-end mobile devices.
                                                </li>
                                                <li className="timeline-bullet-item">
                                                    <span className="timeline-project-name">Virtual Shopping App:</span>
                                                    Built a multi-user VR and mobile spatial e-commerce app with Photon sync, REST APIs, and live checkout; slashed perceived shop load time from 90 seconds to near-instant using custom occlusion culling and CPU/memory optimization.
                                                </li>
                                                <li className="timeline-bullet-item">
                                                    <span className="timeline-project-name">4+ Unity Titles &amp; PR Reviews:</span>
                                                    Maintained and updated 4+ Unity titles, leading pull-request reviews alongside engineering and QA teams while prototyping gameplay features before production.
                                                </li>
                                            </ul>
                                            <ProjectLinks projects={[arenaRumbleData, virtualShoppingData]} />
                                        </div>

                                        <div className="timeline-subsection">
                                            <h4 className="timeline-subsection-title">TAP EGO</h4>
                                            <p className="timeline-subsection-desc">
                                                Scaled the WebGL multiplayer catalog and automated rapid release cycles for the Tap Tap Win platform.
                                            </p>
                                            <ul className="timeline-bullets">
                                                <li className="timeline-bullet-item">
                                                    <strong>6 Original WebGL Titles (Tap Tap Win):</strong> Built 6 original hypercasual WebGL games with real-time multiplayer modes and human-like AI opponents for Tap Tap Win.
                                                </li>
                                                <li className="timeline-bullet-item">
                                                    <strong>Under-3-Day Reskin Pipeline (+4 Reskins):</strong> Engineered an automated asset-swap and build pipeline slashing publication turnaround from 2 weeks to under 3 days, enabling delivery of 4 additional reskins.
                                                </li>
                                                <li className="timeline-bullet-item">
                                                    <strong>Serverless Firebase LiveOps:</strong> Engineered Firebase backends powering live multiplayer events, matchmaking tournaments, and automated rewards.
                                                </li>
                                            </ul>
                                        </div>

                                        <div className="timeline-subsection">
                                            <h4 className="timeline-subsection-title">Selected Independent Projects</h4>
                                            <p className="timeline-subsection-desc">
                                                Delivered multiplayer architectures, ECS/DOTS simulations, playable ads, and 20+ rapid mobile titles.
                                            </p>
                                            <ul className="timeline-bullets">
                                                <li className="timeline-bullet-item">
                                                    <span className="timeline-project-name">Void Rift:</span>
                                                    Engineered core gameplay, AI, dynamic weapon/skill inventories, and server-authoritative combat state machines over Mirror, PlayFab, and Zenject DI for a co-op PvP MOBA; tested in 4v4 matches.
                                                </li>
                                                <li className="timeline-bullet-item">
                                                    <span className="timeline-project-name">4X Strategy MMO (ECS / DOTS):</span>
                                                    Architected an ECS-based 4X strategy MMO proof of concept featuring procedural world maps and real-time multiplayer synchronization, designed for hundreds of concurrent players.
                                                </li>
                                                <li className="timeline-bullet-item">
                                                    <span className="timeline-project-name">Multiplayer RTS &amp; Prototypes:</span>
                                                    Prototyped a multiplayer RTS with procedural dungeons and player-owned settlements alongside tactical shooters backed by Mirror and PlayFab.
                                                </li>
                                                <li className="timeline-bullet-item">
                                                    <span className="timeline-project-name">Football Merge &amp; 20+ Hypercasual Games:</span>
                                                    Developed 20+ hypercasual games and prototypes (including <em>Football Merge</em>, <em>Guess Their Answers</em>, <em>Lumber Ninja</em>, <em>Surf n Go</em>, <em>Throwfest</em>, and <em>Plate Former</em>) with zero-allocation physics pooling, fuzzy answer matching, AI opponents, Firebase backends, plus a lightweight WebGL playable ad for <em>Jif Jam</em> using Luna.
                                                </li>
                                            </ul>
                                            <ProjectLinks projects={[voidRiftData, ballMultiplierData, guessTheirAnswersData, hyperCasualGamesData]} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="timeline-item reveal-hidden">
                                <div className="timeline-marker"></div>
                                <div className="timeline-card">
                                    <div className="timeline-card-header">
                                        <div className="timeline-card-meta-row">
                                            <span className="timeline-company">
                                                <strong className="company-name">Chrono Games</strong>
                                                <span className="company-context">Forest Knight · Remote</span>
                                            </span>
                                            <div className="timeline-time">
                                                <FontAwesomeIcon icon={faCalendarDays} />
                                                <span>Dec 2021 – Nov 2022</span>
                                            </div>
                                        </div>
                                        <h3 className="timeline-job-title">Senior Game Developer</h3>
                                    </div>
                                    <p className="timeline-description">
                                        Led the technical rework of <em>Forest Knight</em> (Google Play &amp; App Store), a live PvP/PvE RPG (150K+ downloads), directing developers and QA to reverse player decline.
                                    </p>
                                    <ul className="timeline-bullets">
                                        <li className="timeline-bullet-item">
                                            <strong>70%+ AWS Server Cost Reduction:</strong> Built a custom Unity client-server architecture on Mirror and PlayFab with skill-based matchmaking across shared dedicated servers, cutting AWS hosting costs by over 70%.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>83% Build Cut &amp; Automated CI/CD:</strong> Reduced package size from 600 MB to 100 MB via Addressables and texture atlasing while automating dedicated-server and iOS release pipelines with Unity Cloud Build and GitHub Actions.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>Zero-Crash Production Stability:</strong> Cut weekly bug and crash reports from 10+ to near zero by resolving CPU and memory bottlenecks with Unity Profiler.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>1,000+ Event Progression Engine:</strong> Engineered a designer-facing system tracking 1,000+ custom events so designers can configure achievements and battle pass content without routine engineering support.
                                        </li>
                                    </ul>
                                    <ProjectLinks projects={[forestKnightData]} />
                                </div>
                            </div>

                            <div className="timeline-item reveal-hidden">
                                <div className="timeline-marker"></div>
                                <div className="timeline-card">
                                    <div className="timeline-card-header">
                                        <div className="timeline-card-meta-row">
                                            <span className="timeline-company">
                                                <strong className="company-name">Front Tech, LLC</strong>
                                                <span className="company-context">Remote</span>
                                            </span>
                                            <div className="timeline-time">
                                                <FontAwesomeIcon icon={faCalendarDays} />
                                                <span>Aug 2021 – Sep 2022</span>
                                            </div>
                                        </div>
                                        <h3 className="timeline-job-title">Senior Game Developer (Part-time from Dec 2021)</h3>
                                    </div>
                                    <p className="timeline-description">
                                        Led <em>Millionaire Deal</em> (Google Play &amp; App Store) through full production and launch, interviewing and mentoring developers while managing engineers and artists.
                                    </p>
                                    <ul className="timeline-bullets">
                                        <li className="timeline-bullet-item">
                                            <strong>Engineering &amp; Product Direction:</strong> Coordinated Git workflows and Agile sprints in Jira while prototyping new game concepts that shaped product direction and investment decisions.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>90-Card Content &amp; Store Economy:</strong> Architected the content pipeline integrating 90 collectible cards (50+ animated cards), 10 characters, custom VFX/SFX, and an in-game store with virtual currency and IAP.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>&lt;130 MB Download Footprint:</strong> Optimized asset streaming and custom sprite memory management with Addressables, keeping total download size under 130 MB while ensuring support for low-end mobile devices.
                                        </li>
                                    </ul>
                                    <ProjectLinks projects={[millionaireDealData]} />
                                </div>
                            </div>

                            <div className="timeline-item reveal-hidden">
                                <div className="timeline-marker"></div>
                                <div className="timeline-card">
                                    <div className="timeline-card-header">
                                        <div className="timeline-card-meta-row">
                                            <span className="timeline-company">
                                                <strong className="company-name">Alamat.tech</strong>
                                                <span className="company-context">Remote</span>
                                            </span>
                                            <div className="timeline-time">
                                                <FontAwesomeIcon icon={faCalendarDays} />
                                                <span>Mar 2020 – Jul 2021</span>
                                            </div>
                                        </div>
                                        <h3 className="timeline-job-title">Intermediate Unity Developer</h3>
                                    </div>
                                    <p className="timeline-description">
                                        Built gameplay, real-time multiplayer, and backend services for <em>Millionaire Deal</em>, an outsourced CCG-style card game for Front Tech, LLC.
                                    </p>
                                    <ul className="timeline-bullets">
                                        <li className="timeline-bullet-item">
                                            <strong>Real-Time Photon Multiplayer:</strong> Built synchronized turn-based card gameplay, Photon matchmaking, reconnect recovery, collectible card mechanics, and purchasable characters.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>Firebase Backend Ownership:</strong> Built and owned the Firebase backend powering the in-game store, randomized card/pack distribution systems, and player inventories.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>Art &amp; VFX Integration:</strong> Integrated card designs, character art, animations, and custom VFX in collaboration with Front Tech&apos;s artists.
                                        </li>
                                    </ul>
                                    <ProjectLinks projects={[millionaireDealData]} />
                                </div>
                            </div>

                            <div className="timeline-item reveal-hidden">
                                <div className="timeline-marker"></div>
                                <div className="timeline-card">
                                    <div className="timeline-card-header">
                                        <div className="timeline-card-meta-row">
                                            <span className="timeline-company">
                                                <strong className="company-name">DASA Studios</strong>
                                                <span className="company-context">Cairo, Egypt</span>
                                            </span>
                                            <div className="timeline-time">
                                                <FontAwesomeIcon icon={faCalendarDays} />
                                                <span>Mar 2019 – Feb 2020</span>
                                            </div>
                                        </div>
                                        <h3 className="timeline-job-title">Junior Unity Developer</h3>
                                    </div>
                                    <p className="timeline-description">
                                        Built foundational online systems and game logic for a unified multi-game parlor hub spanning classical board and card titles.
                                    </p>
                                    <ul className="timeline-bullets">
                                        <li className="timeline-bullet-item">
                                            <strong>Unified Hub Architecture:</strong> Created reusable gameplay modules connecting <em>Estimation</em>, <em>Dominoes</em>, <em>Chess</em>, and <em>Connect Four</em> into a single client.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>Matchmaking &amp; Backend:</strong> Built real-time multiplayer, matchmaking, user accounts, and prize incentives using Unity, Photon, Firebase, and a custom backend.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>Touch UI Systems:</strong> Designed responsive, mobile-first interfaces and optimized animations for smooth performance across varied screen aspect ratios.
                                        </li>
                                    </ul>
                                    <ProjectLinks projects={[]} />
                                </div>
                            </div>

                            <div className="timeline-item reveal-hidden">
                                <div className="timeline-marker"></div>
                                <div className="timeline-card">
                                    <div className="timeline-card-header">
                                        <div className="timeline-card-meta-row">
                                            <span className="timeline-company">
                                                <strong className="company-name">NasNav</strong>
                                                <span className="company-context">Cairo, Egypt</span>
                                            </span>
                                            <div className="timeline-time">
                                                <FontAwesomeIcon icon={faCalendarDays} />
                                                <span>Jun 2017 – Oct 2018</span>
                                            </div>
                                        </div>
                                        <h3 className="timeline-job-title">Junior Unity Developer</h3>
                                    </div>
                                    <p className="timeline-description">
                                        Developed PropTech architectural visualization tools and interactive AR/3D retail applications for real estate and showroom clients.
                                    </p>
                                    <ul className="timeline-bullets">
                                        <li className="timeline-bullet-item">
                                            <strong>PropTech Platform (<em>House Designer</em>):</strong> Developed a house builder and viewer across Web, AR, and VR plus an admin tool that generates, textures, and furnishes 3D environments from floor plans.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>3D Rendering &amp; Scene Configuration:</strong> Built real-time furniture placement and material configuration while optimizing custom shaders, lighting, and rendering for WebGL and mobile XR.
                                        </li>
                                        <li className="timeline-bullet-item">
                                            <strong>Interactive 360° Showroom:</strong> Built a virtual mall and 360° furniture showroom app featuring marker navigation, item interaction, and a shopping cart.
                                        </li>
                                    </ul>
                                    <ProjectLinks projects={[inOutTourData, houseDesignerData]} />
                                </div>
                            </div>

                            <div className="timeline-item reveal-hidden">
                                <div className="timeline-marker"></div>
                                <div className="timeline-card">
                                    <div className="timeline-card-header">
                                        <div className="timeline-card-meta-row">
                                            <span className="timeline-company">
                                                <strong className="company-name">Benha University</strong>
                                                <span className="company-context">Education · Benha, Egypt</span>
                                            </span>
                                            <div className="timeline-time">
                                                <FontAwesomeIcon icon={faCalendarDays} />
                                                <span>2013 – 2017</span>
                                            </div>
                                        </div>
                                        <h3 className="timeline-job-title">B.Sc. in Computer Science</h3>
                                    </div>
                                    <p className="timeline-description">
                                        Faculty of Computers and Artificial Intelligence.
                                    </p>
                                    <ul className="timeline-bullets">
                                        <li className="timeline-bullet-item">
                                            <span className="timeline-project-name">Academic Project (A.M.R.B):</span>
                                            Built a marker-based AR mobile app with interactive 3D movement animations and instructional videos for an active-learning research project with a Physical Education M.Sc. researcher.
                                        </li>
                                    </ul>
                                    <ProjectLinks projects={[amrbData]} />
                                </div>
                            </div>
                        </div>
                    </div>
        </div>
    );
}