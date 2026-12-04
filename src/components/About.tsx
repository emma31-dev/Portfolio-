import { useEffect, useRef } from "react";
import "./About.css";

const About = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            },
            { threshold: 0.1 },
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="about"
            className="about animate-on-scroll"
            ref={sectionRef}
        >
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <p className="section-subtitle">
                    Rust engineer focused on Bitcoin wallet infrastructure and BDK
                </p>

                <div className="about-content">
                    <div className="about-intro">
                        <p>
                            I started in full-stack development, building web
                            apps and APIs, then deliberately moved toward
                            systems engineering and Rust.
                        </p>
                        <p>
                            My current direction is Bitcoin wallet development:
                            building reliable tooling around BDK with attention
                            to transaction safety, network correctness, wallet
                            persistence, and PSBT handling. I contribute
                            upstream through pull requests, code reviews, and
                            issues, while also building projects across the BDK
                            ecosystem.
                        </p>
                    </div>

                    <div className="about-grid">
                        <div className="about-card">
                            <h3>Current Focus</h3>
                            <ul>
                                <li>
                                    Developing Rust-based Bitcoin wallet and CLI
                                    tooling with BDK
                                </li>
                                <li>
                                    Improving transaction creation, network
                                    validation, signing, and PSBT error handling
                                </li>
                                <li>
                                    Exploring wallet persistence and backend
                                    integrations across the BDK ecosystem
                                </li>
                                <li>
                                    Building careful, dependable infrastructure
                                    for Bitcoin applications
                                </li>
                            </ul>
                        </div>

                        <div className="about-card">
                            <h3>BDK Open-Source Contributions</h3>
                            <ul>
                                <li>
                                    PRs: merged{" "}
                                    <a href="https://github.com/bitcoindevkit/bdk-cli/pull/367" target="_blank" rel="noopener noreferrer">
                                        backend scan validation
                                    </a>{" "}
                                    and{" "}
                                    <a href="https://github.com/bitcoindevkit/bdk-cli/pull/363" target="_blank" rel="noopener noreferrer">
                                        PSBT error handling
                                    </a>
                                    ; open work on{" "}
                                    <a href="https://github.com/bitcoindevkit/bdk-cli/pull/370" target="_blank" rel="noopener noreferrer">
                                        network-safe recipients
                                    </a>{" "}
                                    and{" "}
                                    <a href="https://github.com/bitcoindevkit/bdk-cli/pull/376" target="_blank" rel="noopener noreferrer">
                                        REPL persistence
                                    </a>
                                </li>
                                <li>
                                    Code reviews on{" "}
                                    <a href="https://github.com/bitcoindevkit/bdk-cli/pull/393" target="_blank" rel="noopener noreferrer">
                                        chunked Bitcoin Core RPC responses
                                    </a>
                                    ,{" "}
                                    <a href="https://github.com/bitcoindevkit/bdk-cli/pull/378" target="_blank" rel="noopener noreferrer">
                                        Taproot compilation
                                    </a>
                                    , and{" "}
                                    <a href="https://github.com/bitcoindevkit/bdk-cli/pull/377" target="_blank" rel="noopener noreferrer">
                                        wallet network safety
                                    </a>
                                </li>
                                <li>
                                    Issues raised on{" "}
                                    <a href="https://github.com/bitcoindevkit/bdk-cli/issues/395" target="_blank" rel="noopener noreferrer">
                                        mainnet warning behavior
                                    </a>
                                    ,{" "}
                                    <a href="https://github.com/bitcoindevkit/bdk-cli/issues/394" target="_blank" rel="noopener noreferrer">
                                        minimum output values
                                    </a>
                                    , and{" "}
                                    <a href="https://github.com/bitcoindevkit/bdk/issues/2476" target="_blank" rel="noopener noreferrer">
                                        shared wallet configuration
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className="about-card">
                            <h3>Broader Blockchain Experience</h3>
                            <ul>
                                <li>
                                    Solidity smart contracts on EVM-compatible
                                    networks
                                </li>
                                <li>
                                    Rust smart contracts and backend services
                                    for NEAR Protocol
                                </li>
                                <li>
                                    Full-stack applications, APIs, and
                                    off-chain services
                                </li>
                            </ul>
                        </div>

                        <div className="about-card">
                            <h3>Engineering Background</h3>
                            <ul>
                                <li>
                                    Full-stack experience with React, Next.js,
                                    TypeScript, REST APIs, and databases
                                </li>
                                <li>
                                    Systems engineering in Rust, with a focus on
                                    reliability and correctness
                                </li>
                                <li>
                                    Electrical and electronics engineering
                                    background
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="about-cta">
                        <p className="about-cta-lead">
                            Most of my current work centers on Rust, Bitcoin
                            wallets, and the BDK ecosystem. Follow my open-source
                            work on GitHub.
                        </p>
                        <a
                            href="https://github.com/emma31-dev"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="about-cta-link"
                        >
                            See projects here
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M7 17L17 7M17 7H7M17 7v10" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
