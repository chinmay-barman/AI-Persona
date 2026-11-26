import styles from './GreetingWrapper.module.css';

function GreetingWrapper() {
    return (
        <div className={styles.greetingWrapper}>
            <div className={styles.greetingContent}>
                <h1 className={styles.greetingTitle}>Welcome</h1>
                <span className={styles.greetingConnector}>To</span>
                <h2 className={styles.appName}>Chinmay's AI Persona</h2>
                <p className={styles.greetingSubtitle}>
                    Ask me anything about Chinmay
                </p>
            </div>
        </div>
    );
}

export default GreetingWrapper;