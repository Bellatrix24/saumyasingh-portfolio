import GenerativeBackground from './GenerativeBackground';

interface HomeSectionProps {
  onSectionChange: (section: string) => void;
}

const HomeSection = ({ onSectionChange }: HomeSectionProps) => {
  const sections = [
    { id: 'projects', label: 'Projects' },
    { id: 'info', label: 'About Me' },
    { id: 'contact', label: 'Contact' },
    { id: 'resume', label: 'Resume' },
  ];

  return (
    <div className="relative h-screen flex flex-col p-6 fade-in overflow-hidden">
      <GenerativeBackground />

      {/* Decorative sakura image positioned on the right, above the canvas but behind the content */}
      {/* Decorative sakura: provide a high-res @2x image at /sakura@2x.png for crispness on high-DPI screens */}
      <picture
        className="absolute right-0 top-0 pointer-events-none select-none hidden sm:block"
        style={{ zIndex: 5, height: '100vh' }}
        aria-hidden="true"
      >
        <source srcSet="/sakura@2x.png 2x, /sakura.png 1x" />
        <img
          src="/sakura.png"
          alt=""
          className="object-cover opacity-98 w-[60vw] sm:w-[55vw] md:w-[50vw] h-full max-h-[100vh]"
          style={{
            // keep image rendering smooth
            imageRendering: 'auto',
          }}
        />
      </picture>

  <div className="relative z-10 h-full p-8 flex flex-col">
        {/* Centered name block */}
        {/* shift block right a bit to avoid overlapping with the sakura artwork on the right */}
        <div className="flex-1 flex flex-col justify-center items-start md:items-start">
          <div className="mb-2 md:pl-8 lg:pl-12 xl:pl-20 w-full max-w-2xl">
            <h1 className="font-playfair text-6xl md:text-7xl lg:text-8xl font-medium text-foreground leading-tight transform md:translate-x-6 lg:translate-x-10">
              <span className="block">Saumya</span>
                <span className="block ml-32 md:ml-36 lg:ml-40">Singh</span>
            </h1>
            <p className="font-futura text-lg md:text-xl text-muted-foreground mt-3">
              Machine Learning Engineer & Software Developer
            </p>

            {/* Nav moved here so it sits directly under the subtitle */}
            <nav className="mt-2">
              <ul className="w-full max-w-xs">
                {sections.map((section, index) => (
                  <li key={section.id} className="overflow-visible">
                    <button
                      onClick={() => onSectionChange(section.id)}
                      className="nav-link font-futura text-lg text-muted-foreground hover:text-foreground transition-colors duration-300 block text-left"
                      style={{ transform: `translateX(${20 + index * 11}px)` }}
                    >
                      {section.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

    {/* Nav moved above under the subtitle */}

        <div className="flex justify-center mt-auto mb-4">
  <div className="text-center text-sm text-muted-foreground leading-relaxed font-mono max-w-xs stagger-in px-2 md:px-4 lg:px-6">
    <div className="space-y-1">
      <p>Code listens. It adapts. It grows.</p>
      <p>Make it simple. Make it matter.</p>
    </div>
  </div>
</div>

      </div>
    </div>
  );
};

export default HomeSection;
