import styles from './Navbar.module.css'
import { LuUserRound, LuBrainCircuit, LuFolderOpen, LuFileText, LuGraduationCap } from "react-icons/lu";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiLeetcode,SiHackerrank,SiGeeksforgeeks } from "react-icons/si";
import ProfilePic from '../assets/images/Profile.jpg';
import { sendChatMessage } from '../services/chatApi';

function Navbar({ setMessages, onClose }){

    const handleInstantClick = async (label) => {
        onClose?.();
        const userMessage = {
            id: Date.now(),
            role: "user",
            content: label,
        };
        setMessages((prev) => [...prev, userMessage]);

        try {
            const reply = await sendChatMessage(label);
            const assistantReply = {
                id: Date.now() + 1,
                role: "assistant",
                content: reply,
            };
            setMessages((prev) => [...prev, assistantReply]);
        } catch (error) {
            const assistantReply = {
                id: Date.now() + 1,
                role: "assistant",
                content: "LLM error! try again later.",
            };
            setMessages((prev) => [...prev, assistantReply]);
        }
    };

    return(
        <nav className={styles.container}>
            <div className={styles.profile}>
                <div className={styles.profileimage}>
                    <img src={ProfilePic} alt="Chinmay Barman" className={styles.profileimg} />
                </div>
                <p>Chinmay Barman</p>
                <p>MERN Stack Developer | GenAI(LLM) | Agentic AI Enthusiast</p>
            </div>
            <div className={styles.instants}>
                <p>Instants</p>
                <a href="#about" onClick={() => handleInstantClick("About")}><LuUserRound className={styles.icons}/><p>About</p></a>
                <a href="#skills" onClick={() => handleInstantClick("Skills")}><LuBrainCircuit className={styles.icons}/><p>Skills</p></a>
                <a href="#projects" onClick={() => handleInstantClick("Projects")}><LuFolderOpen className={styles.icons}/><p>Projects</p></a>
                <a href="#resume" onClick={() => handleInstantClick("Resume")}><LuFileText className={styles.icons}/><p>Resume</p></a>
                <a href="#education" onClick={() => handleInstantClick("Education")}><LuGraduationCap className={styles.icons}/><p>Education</p></a>
            </div>
            <div className={styles.coding}>
                <p>Coding Profiles</p>
                <a href={import.meta.env.VITE_GITHUB_URL || "#"} target="_blank" rel="noopener noreferrer"><FaGithub className={styles.icons}/><p>GitHub</p></a>
                <a href={import.meta.env.VITE_LEETCODE_URL || "#"} target="_blank" rel="noopener noreferrer"><SiLeetcode className={styles.icons}/><p>Leetcode</p></a>
                <a href={import.meta.env.VITE_HACKERRANK_URL || "#"} target="_blank" rel="noopener noreferrer"><SiHackerrank className={styles.icons}/><p>HackerRank</p></a>
                <a href={import.meta.env.VITE_GEEKSFORGEEKS_URL || "#"} target="_blank" rel="noopener noreferrer"><SiGeeksforgeeks className={styles.icons}/><p>GreeksForGreeks</p></a>
            </div>
            <div className={styles.social}>
                <p>Social Connect</p>
                <a href={import.meta.env.VITE_LINKEDIN_URL || "#"} target="_blank" rel="noopener noreferrer"><FaLinkedin className={styles.icons}/><p>LinkedIn</p></a>
                <a href={import.meta.env.VITE_X_URL || "#"} target="_blank" rel="noopener noreferrer"><FaXTwitter className={styles.icons}/><p>X (Twitter)</p></a>
                <a href={import.meta.env.VITE_INSTAGRAM_URL || "#"} target="_blank" rel="noopener noreferrer"><FaInstagram className={styles.icons}/><p>Instagram</p></a>
                <a href={import.meta.env.VITE_FACEBOOK_URL || "#"} target="_blank" rel="noopener noreferrer"><FaFacebook className={styles.icons}/><p>Facebook</p></a>
            </div>
        </nav>
    )
}

export default Navbar