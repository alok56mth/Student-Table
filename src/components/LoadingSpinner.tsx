const LoadingSpinner = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/5 backdrop-blur-lg">
    <div className="flex flex-col items-center gap-5 rounded-3xl bg-card/90 backdrop-blur-xl p-12 shadow-2xl border border-border/30 animate-scale-in">
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border-[3px] border-primary/10" />
        <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-t-primary" style={{ animationDuration: '0.8s' }} />
        <div className="absolute inset-2 animate-spin rounded-full border-[2px] border-transparent border-b-accent" style={{ animationDuration: '1.2s', animationDirection: 'reverse' }} />
      </div>
      <div className="text-center">
        <span className="text-sm font-bold text-foreground tracking-wide block">Processing</span>
        <span className="text-xs text-muted-foreground mt-0.5 block">Please wait a moment...</span>
      </div>
    </div>
  </div>
);

export default LoadingSpinner;
