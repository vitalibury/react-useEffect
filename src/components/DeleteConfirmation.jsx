import { useEffect } from "react";
import ProgreeBar from "./ProgressBar";

const TIMER = 4000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  useEffect(() => {
    let timeout = setTimeout(() => {
      onConfirm();
    }, TIMER);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
      <ProgreeBar timer={TIMER} />
    </div>
  );
}
