import styles from './Badge.module.css'

export default function Badge({status, className}){
    let classes = `${styles.badge} ${styles[status]}`;

    classes = classes + (className ? ` ${className}` : '');

    return <span className={classes}>{status}</span>
}