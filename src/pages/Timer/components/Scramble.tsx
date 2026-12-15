import type { Alg } from "cubing/alg";
import styles from "../Timer.module.css";
import ScramblePreview from "@/components/ScramblePreview";

function Scramble({ scramble } : { scramble : Alg}) {
  if (scramble == null) return
  return (
    <div className={"row-container"}>
      <div className={styles.scramblePreview}>
        <ScramblePreview alg={scramble} width="150px" height="100px" />
      </div>
      <div className="center-container">
        <p style={{ maxHeight: "100px", maxWidth: "250px"}}>{scramble.toString()}</p>
      </div>
    </div>
  )
}
export default Scramble;
