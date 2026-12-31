import { useEffect, useState } from "react";
import css from "./Loader.module.css";

interface LoaderProps {
  onDone?: () => void;
  overlay?: boolean;
}

export default function Loader({ onDone, overlay }: LoaderProps) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (percent === 100) {
      onDone?.();
      return;
    }
    const timer = setTimeout(() => setPercent(percent + 1), 20);
    return () => clearTimeout(timer);
  }, [percent, onDone]);

  const loader = (
    <div className={css.loader}>
      <div className={css.ring} />
      <span className={css.percent}>{percent}%</span>
    </div>
  );

  return overlay ? <div className={css.overlay}>{loader}</div> : loader;
}
