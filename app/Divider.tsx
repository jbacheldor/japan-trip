import styles from './styles/divider.module.css'

type Props = {
    title: string,
    dates: string,
    travelTime: string,
}

const Divider: React.FC<Props> = ({title, dates, travelTime}) => {

    return (
        <div className={styles.divider}>
            <hr/>
            <div className={styles.main}>
                <span>{title}</span>
                <span>{dates}</span>
                <span>{travelTime}</span>
            </div>
            <hr/>
        </div>
    )
}

export default Divider;