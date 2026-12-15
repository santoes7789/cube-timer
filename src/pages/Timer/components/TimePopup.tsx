import Popup from "@/components/Popup";
import { useDB } from "@/contexts/DBContext";
import type { Time } from "@/db/times";

function TimePopup({ onHide, time } : { onHide: () =>void, time: Time}) {
  const db = useDB();
  if (time === null) return

  return (
    <Popup show={time !== null} onHide={onHide}>
      <div>
        <h1>{time.getFormattedTimeValue()}</h1>
        <p>{new Date(time.timestamp).toLocaleString()}</p>
        <p>{time.scramble}</p>


        <div className="row-container">
          <a onClick={onHide}>Close</a>
          <a onClick={() => {
            db.deleteTime(time.id)
            onHide()
          }}>Delete</a>
        </div>
      </div>
    </Popup>
  )
}

export default TimePopup;
