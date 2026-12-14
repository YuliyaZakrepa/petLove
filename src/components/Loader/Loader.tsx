import { useEffect, useState } from "react";
import css from "./Loader.module.css";

interface LoaderProps {
  onDone?: () => void;
}

export default function Loader({ onDone }: LoaderProps) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (percent === 100) {
      onDone?.();
      return;
    }
    const timer = setTimeout(() => setPercent(percent + 1), 20);
    return () => clearTimeout(timer);
  }, [percent, onDone]);

  return (
    <div className={css.loader}>
      <div className={css.ring} />
      <span className={css.percent}>{percent}%</span>
    </div>
  );
}
