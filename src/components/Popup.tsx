import type { ReactNode } from "react";
import styles from "./Popup.module.css"

function Popup({ show, onHide, children }: { show: boolean, onHide: () => void, children: ReactNode }) {

  if (!show) return;

  return (
    <div className={styles.popupOverlay} onClick={onHide}>
      <div className={styles.popupContent} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )

}

export default Popup;
