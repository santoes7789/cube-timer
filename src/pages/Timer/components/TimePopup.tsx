import Popup from "@/components/Popup";
import type { Time } from "@/db/times";

function TimePopup({ onHide, time } : { onHide: () =>void, time: Time}) {
  if (time === null) return

  return (
    <Popup show={time !== null} onHide={onHide}>
      <div>
        <h1>{time.getFormattedTimeValue()}</h1>
        <p>{new Date(time.timestamp).toLocaleString()}</p>
        <p>{time.scramble}</p>


        <a>Close</a>
        <div></div>
        <a>Delete</a>
      </div>
    </Popup>
  )
}

export default TimePopup;
