import styles from './Loading.module.css';

function Loading() {
    return (
        <div className={styles.loadingWrapper}>
            <div className={styles.dot}></div>
            <div className={styles.dot}></div>
            <div className={styles.dot}></div>
        </div>
    );
}

export default Loading;
