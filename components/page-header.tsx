interface PageHeaderProps {
  title: string
  subtitle?: string
  description?: string
}

export function PageHeader({ title, subtitle, description }: PageHeaderProps) {
  return (
    <section className="pt-32 md:pt-40 pb-16 md:pb-20 px-6 md:px-10 bg-[linear-gradient(135deg,#0A0A0A_0%,#1A1A0A_50%,#0A0A0A_100%)] relative overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 50%)
          `
        }}
      />
      
      <div className="max-w-[1300px] mx-auto text-center relative z-10">
        {subtitle && (
          <p className="text-xs tracking-[6px] text-primary uppercase mb-4">
            {subtitle}
          </p>
        )}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[6px] md:tracking-[10px] text-foreground mb-6">
          {title.toUpperCase()}
        </h1>
        <div className="w-16 h-[2px] bg-primary mx-auto mb-6" />
        {description && (
          <p className="text-muted-foreground text-base md:text-lg tracking-[2px] max-w-2xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
