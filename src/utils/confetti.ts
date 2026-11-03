import confetti from 'canvas-confetti';

export const triggerMiniConfetti = (originX?: number, originY?: number) => {
  confetti({
    particleCount: 18,
    spread: 45,
    origin: {
      x: originX !== undefined ? originX / window.innerWidth : 0.5,
      y: originY !== undefined ? originY / window.innerHeight : 0.5,
    },
    colors: ['#A5B4FC', '#F472B6', '#34D399', '#FBBF24', '#A78BFA'],
    ticks: 120,
    gravity: 1.1,
    scalar: 0.8,
  });
};

export const triggerFullDayConfetti = () => {
  const duration = 2.5 * 1000;
  const animationEnd = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#A5B4FC', '#F472B6', '#34D399', '#FBBF24', '#A78BFA'],
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#A5B4FC', '#F472B6', '#34D399', '#FBBF24', '#A78BFA'],
    });

    if (Date.now() < animationEnd) {
      requestAnimationFrame(frame);
    }
  };

  frame();
};

export const triggerMilestoneStars = () => {
  confetti({
    particleCount: 40,
    spread: 100,
    origin: { y: 0.4 },
    shapes: ['star'],
    colors: ['#FBBF24', '#F472B6', '#818CF8'],
    scalar: 1.2,
  });
};
