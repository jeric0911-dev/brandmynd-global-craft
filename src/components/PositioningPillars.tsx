const PositioningPillars = () => {
  const pillars = [
    {
      title: "Strategy-led",
      description: "Market insights and brand positioning that drive competitive advantage."
    },
    {
      title: "Integrated execution",
      description: "Seamless campaigns across every channel, from concept to deployment."
    },
    {
      title: "Global craft",
      description: "World-class creative and production standards, wherever you compete."
    }
  ];

  return (
    <section className="py-6 xxs:py-8 xs:py-10 sm:py-14 md:py-20 lg:py-24 px-2 xxs:px-3 xs:px-4 sm:px-6 bg-secondary/30">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 xxs:gap-5 xs:gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {pillars.map((pillar, index) => (
            <div key={index} className="text-center sm:text-left">
              <h3 className="text-base xxs:text-lg xs:text-xl sm:text-2xl md:text-3xl font-medium mb-1.5 xxs:mb-2 xs:mb-3 sm:mb-4">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground text-xs xxs:text-sm xs:text-base sm:text-lg leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PositioningPillars;
