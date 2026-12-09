interface IconProps {
  size?: number;
  className?: string;
}

// SVG seafood icons. Replace with a real illustration set if available.
// Fish face left and tails sit on the right, so the set reads consistently.
function FishLargeIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M3 12C5 8.8 8.5 7.5 13 7.5C16.2 7.5 18.3 9.2 19.2 12C18.3 14.8 16.2 16.5 13 16.5C8.5 16.5 5 15.2 3 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M18.8 12L22 9V15L18.8 12Z" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M8.5 7.9L10 4.8H12.5L13.2 7.6" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <circle cx="6.5" cy="11" r="1" fill="currentColor"/>
    </svg>
  );
}

function SquidIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3C9.8 3 8.5 5.5 8.5 8.5V13C8.5 14.5 10 15.5 12 15.5C14 15.5 15.5 14.5 15.5 13V8.5C15.5 5.5 14.2 3 12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M8.6 9L6 11V13.5L8.6 12.5" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M15.4 9L18 11V13.5L15.4 12.5" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <circle cx="10.5" cy="9" r="0.8" fill="currentColor"/>
      <circle cx="13.5" cy="9" r="0.8" fill="currentColor"/>
      <path d="M10.5 15.5V20.5M12 15.5V21.5M13.5 15.5V20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function LobsterIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="13.5" rx="3.5" ry="5.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M9.5 10L6 8.5M14.5 10L18 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M6 8.5C4.5 7.5 4 5.8 4.5 4.2C5.8 4.8 7 5.8 7.6 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M18 8.5C19.5 7.5 20 5.8 19.5 4.2C18.2 4.8 17 5.8 16.4 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10.5 8L9.5 4.5M13.5 8L14.5 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M9 13.5H15M9 16H15" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      <path d="M9.5 19L12 21.5L14.5 19" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <circle cx="10.5" cy="10.5" r="0.8" fill="currentColor"/>
      <circle cx="13.5" cy="10.5" r="0.8" fill="currentColor"/>
    </svg>
  );
}

function FlatfishIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M3 12C3.5 9.5 6.5 8.5 11 8.5C15.5 8.5 17.5 10 17.5 12C17.5 14 15.5 15.5 11 15.5C6.5 15.5 3.5 14.5 3 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M17.2 12L21 9.5V14.5L17.2 12Z" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <circle cx="7.5" cy="10.5" r="0.9" fill="currentColor"/>
      <circle cx="10.5" cy="10.5" r="0.9" fill="currentColor"/>
      <path d="M6 12.8H13.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  );
}

function GameFishIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 12C4 8.2 7.6 6.7 12.4 6.7C15.2 6.7 17 8.5 17.5 12C17 15.5 15.2 17.3 12.4 17.3C7.6 17.3 4 15.8 2.5 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M17.2 12L21.5 8.1V15.9L17.2 12Z" fill="currentColor" opacity="0.32" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M7 7.8L8.8 3.5L10 6.8L12 4.5L13 7" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round"/>
      <path d="M8.8 16.6L10.4 19.5L12.2 17.2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round"/>
      <path d="M11.5 11.8C13 11 14.5 11 16 11.8" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      <path d="M5.4 11.1C5.4 11.1 6.3 10.5 7.2 11.1" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      <circle cx="5.2" cy="10.2" r="0.9" fill="currentColor"/>
    </svg>
  );
}

function MusselIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3C7.5 5 4.5 9 4.5 13.5C4.5 17.5 8 20.5 12 20.5C16 20.5 19.5 17.5 19.5 13.5C19.5 9 16.5 5 12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M12 4.5C10.5 9 10.5 15 12 19.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M8 9.5C9 11 9.5 13 9.5 15.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
      <path d="M16 9.5C15 11 14.5 13 14.5 15.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
    </svg>
  );
}

function SardineIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M3.5 12C5.5 9.8 8.5 9.2 11.5 9.2C14.5 9.2 16 10.5 16.5 12C16 13.5 14.5 14.8 11.5 14.8C8.5 14.8 5.5 14.2 3.5 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M16.3 12L20 9.5V14.5L16.3 12Z" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <circle cx="6.5" cy="11.2" r="0.8" fill="currentColor"/>
      <path d="M9.5 9.2L10.3 7.2H12.3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M8.5 12.5H12.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  );
}

function WhiteFishIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M3 12C4.5 8.8 8 7.5 12 7.5C14.5 7.5 16 9 17 12C16 15 14.5 16.5 12 16.5C8 16.5 4.5 15.2 3 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M16.8 12L21 9.2V14.8L16.8 12Z" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M9 7.7L10.3 5.2H12.8" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <circle cx="6.5" cy="11" r="1" fill="currentColor"/>
      <path d="M10 11.8C11 12.5 12.5 12.5 13.5 11.8" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  );
}

function OtherFishIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M3 12C5 10 8.5 9.2 12.5 9.2C15.5 9.2 17 10.5 17.5 12C17 13.5 15.5 14.8 12.5 14.8C8.5 14.8 5 14 3 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M17.2 12L21 9.5V14.5L17.2 12Z" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M10 9.4L11 7.2H13.2L13.5 9.2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <circle cx="6.2" cy="11" r="0.9" fill="currentColor"/>
    </svg>
  );
}

function FreshwaterIcon({ size = 24, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M3 12C3.8 8.8 7 6.8 11.5 6.8C15.5 6.8 17.5 9 17.5 12C17.5 15 15.5 17.2 11.5 17.2C7 17.2 3.8 15.2 3 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M17.2 12L21 8.5V15.5L17.2 12Z" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M10.5 7.1L12 4.8H14.8" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M9.5 8.8C8.8 10 8.8 14 9.5 15.2" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      <circle cx="6" cy="11" r="1" fill="currentColor"/>
    </svg>
  );
}

const iconMap: Record<string, React.FC<IconProps>> = {
  "fish-large": FishLargeIcon,
  "squid": SquidIcon,
  "lobster": LobsterIcon,
  "flatfish": FlatfishIcon,
  "gamefish": GameFishIcon,
  "mussel": MusselIcon,
  "sardine": SardineIcon,
  "whitefish": WhiteFishIcon,
  "otherfish": OtherFishIcon,
  "freshwater": FreshwaterIcon,
};

interface SeafoodIconProps {
  type: string;
  size?: number;
  className?: string;
}

export function SeafoodIcon({ type, size = 24, className = "" }: SeafoodIconProps) {
  const Icon = iconMap[type] ?? OtherFishIcon;
  return <Icon size={size} className={className} />;
}
