import { useState, useEffect } from "react";

const Countdown = () => {
  const [days, setDays] = useState(14);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const [isFlippingDays, setIsFlippingDays] = useState(false);
  const [isFlippingHours, setIsFlippingHours] = useState(false);
  const [isFlippingMinutes, setIsFlippingMinutes] = useState(false);
  const [isFlippingSeconds, setIsFlippingSeconds] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
        clearInterval(interval);
        return;
      }

      setSeconds((prevSeconds) => {
        if (prevSeconds === 0) {
          setMinutes((prevMinutes) => {
            if (prevMinutes === 0) {
              setHours((prevHours) => {
                if (prevHours === 0) {
                  setDays((prevDays) => prevDays - 1);
                  return 23;
                }
                return prevHours - 1;
              });
              return 59;
            }
            return prevMinutes - 1;
          });
          return 59;
        }
        return prevSeconds - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [days, hours, minutes, seconds]);

  useEffect(() => {
    setIsFlippingSeconds(true);
    const timeout = setTimeout(() => setIsFlippingSeconds(false), 600);
    return () => clearTimeout(timeout);
  }, [seconds]);

  useEffect(() => {
    setIsFlippingMinutes(true);
    const timeout = setTimeout(() => setIsFlippingMinutes(false), 600);
    return () => clearTimeout(timeout);
  }, [minutes]);

  useEffect(() => {
    setIsFlippingHours(true);
    const timeout = setTimeout(() => setIsFlippingHours(false), 600);
    return () => clearTimeout(timeout);
  }, [hours]);

  useEffect(() => {
    setIsFlippingDays(true);
    const timeout = setTimeout(() => setIsFlippingDays(false), 600);
    return () => clearTimeout(timeout);
  }, [days]);

  return (
    <div className="countdown">
      <ul>
        <li>
          <div className={`flip-card ${isFlippingDays ? 'flipping' : ''}`}>
            <div className="card-top">
              <span>{days}</span>
            </div>
            <div className="card-bottom">
              <span>{days}</span>
            </div>
          </div>
          <p>days</p>
        </li>
        <li>
          <div className={`flip-card ${isFlippingHours ? 'flipping' : ''}`}>
            <div className="card-top">
              <span>{hours}</span>
            </div>
            <div className="card-bottom">
              <span>{hours}</span>
            </div>
          </div>
          <p>hours</p>
        </li>
        <li>
          <div className={`flip-card ${isFlippingMinutes ? 'flipping' : ''}`}>
            <div className="card-top">
              <span>{minutes}</span>
            </div>
            <div className="card-bottom">
              <span>{minutes}</span>
            </div>
          </div>
          <p>minutes</p>
        </li>
        <li>
          <div className={`flip-card ${isFlippingSeconds ? 'flipping' : ''}`}>
            <div className="card-top">
              <span>{seconds}</span>
            </div>
            <div className="card-bottom">
              <span>{seconds}</span>
            </div>
          </div>
          <p>seconds</p>
        </li>
      </ul>
    </div>
  );
};

export default Countdown;