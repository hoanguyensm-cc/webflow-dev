import confetti from 'canvas-confetti';

interface BadgeProps {
  text: string;
  image?: {
    src: string;
    alt: string;
  }
  emoji?: string;
  emojiSize?: number;
  showImage?: boolean;
  variant: 'Light' | 'Dark';
}

function fireConfetti(emoji: string, emojiSize:number)
 {
    const scalar = emojiSize || 1;
    const shape = confetti.shapeFromText({
        text: emoji || '🎉',
        scalar
    });

  confetti({
    particleCount: 100,
    spread: 70,
    shapes: [shape],
    scalar
  });
}

export const Badge = ({ text, image, emoji='🎉', emojiSize=1, showImage = false, variant }: BadgeProps) => (
  <button className="confetti-cannon" onClick={() => fireConfetti(emoji, emojiSize)}
    style={{
      backgroundColor: variant === 'Light' ? 'var(--light-blue, #eee)' : 'var(--dark-blue, #333)', // use variables
      color: variant === 'Light' ? 'var(--dark-blue, #333)' : 'var(--light-blue, #eee)', // use variables
    }}
  >
    {showImage && <img src={image?.src} alt={image?.alt} />}
    {text}
  </button>
);
