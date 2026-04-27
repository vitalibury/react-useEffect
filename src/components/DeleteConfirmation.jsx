import { useEffect, useState } from "react";

const TIMER = 4000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  const [progressInterval, setProgressInterval] = useState(TIMER);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgressInterval(prevValue => prevValue - 10);
    }, 10);

    return () => clearInterval(interval);
  }, []);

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
      <progress style={{'width': '100%'}} value={progressInterval} max={TIMER}></progress>
    </div>
  );
}
