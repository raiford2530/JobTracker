import styles from './DashboardCard.module.css'
import { Bookmark, Send, CalendarDays, Handshake, X, Layers} from 'lucide-react'

const iconSize = 30;

export default function DashboardCard({status, count}){

    let icon = null;
    let iconStyle = '';

    if(status === 'Total'){
        icon = <Layers size={iconSize} color='#7C3AED' />
        iconStyle= styles.iconSaved;
    }
    else if(status === 'Saved'){
        icon = <Bookmark size={iconSize} color='#515D80' />
        iconStyle= styles.iconSaved;
    }else if(status === 'Applied'){
        icon = <Send size={iconSize} color='#005FCC' />
        iconStyle = styles.iconApplied;
    }else if(status === 'Interview'){
        icon = <CalendarDays size={iconSize} color='#5B21DB' />
        iconStyle = styles.iconInterview;
    }else if(status === 'Offer'){
        icon = <Handshake size={iconSize} color='#2F8F1F' />
        iconStyle = styles.iconOffer;
    }else if(status === 'Rejected'){
        icon = <X size={iconSize} color='#DC2626' />
        iconStyle = styles.iconRejected;
    }

    return <div className={styles.dashboardCard}>
        <span className={styles.status}>{status}</span>
        <div className={styles.iconContainer}>
            <span className={styles.quantity}>{count}</span>
            <span className={`${styles.icon} ${iconStyle}`}>{icon}</span>
        </div>

    </div>
}