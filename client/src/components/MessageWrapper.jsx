import MarkdownRenderer from './MarkdownRenderer';
import styles from './MessageWrapper.module.css';

function MessageWrapper({ message }) {
    return (
        <div className={styles.messageWrapper}>
            {message.role === 'user' ? (
                <p className={styles.userMessage}>{message.content}</p>
            ) : (
                <div className={styles.assistantMessage}>
                    <MarkdownRenderer content={message.content} />
                </div>
            )}
        </div>
    );
}

export default MessageWrapper;
