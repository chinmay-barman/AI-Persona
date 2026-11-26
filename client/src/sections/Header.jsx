import styles from './Header.module.css'
import { TbMenuDeep } from "react-icons/tb";
function Header({ onMenuClick }){
    return(
        <div className={styles.container}>
            <button
                type="button"
                className={styles.hamburger}
                onClick={onMenuClick}
                aria-label="Open navigation menu"
            >
                <TbMenuDeep/>
            </button>
            <div className={styles.text}>AI Persona</div>
            <div className={styles.spacer} aria-hidden="true"></div>
        </div>
    )
}

export default Header;