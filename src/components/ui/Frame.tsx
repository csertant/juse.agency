interface FrameProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function Frame({ children, className = "", style }: FrameProps) {
  return (
    <div className={`border border-line bg-paper ${className}`} style={style}>
      {children}
    </div>
  );
}
