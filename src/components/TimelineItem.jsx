import useOnScreen from '../hooks/useOnScreen'
import { iconMap } from '../data/iconMap'

function TimelineItem({ event, index }) {
    const isRight = index % 2 !== 0
    const [ref, isVisible] = useOnScreen()
    const IconComponent = iconMap[event.icon]

    return (
        <div
            ref={ref}
            className={`timeline-item ${isRight ? 'timeline-item-right' : 'timeline-item-left'} ${isVisible ? 'is-visible' : ''}`}
        >
            <div className="timeline-content">
                <div className={`timeline-icon icon-${event.category}`}>
                    <IconComponent size={22} />
                </div>
                <span className="timeline-year">{event.year}</span>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
            </div>
        </div>
    )
}
export default TimelineItem