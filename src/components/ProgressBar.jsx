import { useEffect, useState } from "react";

export default function ProgreeBar({timer}) {
      const [progressInterval, setProgressInterval] = useState(timer);
    
      useEffect(() => {
        const interval = setInterval(() => {
          setProgressInterval(prevValue => prevValue - 10);
        }, 10);
    
        return () => clearInterval(interval);
      }, []);

      return <progress style={{'width': '100%'}} value={progressInterval} max={timer}></progress>
}