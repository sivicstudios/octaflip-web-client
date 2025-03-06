import useCountdown from "../hooks/useCountdown";
import { formatTime } from "../utils/helpers";

export const CountdownTimer = ({
  startTime,
  duration,
}: {
  startTime: any;
  duration: any;
}) => {
  const timeLeft = useCountdown(startTime, duration);

  return (
    <div className="flex flex-col justify-center">
      <div className="w-auto text-stone-100">{formatTime(timeLeft)}</div>
    </div>
  );
};
