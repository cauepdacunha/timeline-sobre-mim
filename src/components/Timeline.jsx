import { timelineEvents } from "./timelineData"
import TimelineItem from "./TimelineItem"

function Timeline () {
    return(
        <div className="timeline">
            {timelineEvents.map((event, index) => 
            <TimelineItem key = {event.id} event={event} index = {index} />)}
        </div>
    )
}

export default Timeline