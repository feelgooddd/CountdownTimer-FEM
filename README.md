# Launch Countdown Timer

A Frontend Mentor challenge. A countdown timer that ticks down to a launch date.

## Built With

- React
- TypeScript
- Vite
- CSS

## Features

- Live countdown displaying days, hours, minutes, and seconds
- Flip animation on each card when the number changes
- Responsive layout
- Fixed footer with social links

## Implementation Notes

The countdown logic lives in `Countdown.tsx`. Rather than calculating time remaining from a target date using a `Date` object, I deliberately used nested `setState` callbacks to practice working with React's state update patterns and stale closure behaviour in `useEffect`.

## Getting Started

```bash
npm install
npm run dev
```

## Credit

Challenge by [Frontend Mentor](https://www.frontendmentor.io/challenges/launch-countdown-timer-N0XkGfyz-)