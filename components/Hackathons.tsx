import {
  OpacityAnimatedElement,
  PositionAnimatedText,
  SlideInText,
} from "./AnimateClientComps/HomeText";

const HackathonsContribution = () => {
  return (
    <div id="hackathons" className="py-16 bg-lightWhite text-secondary">
      <div className="w-[90vw] max-w-3xl p-2 md:p-10 mx-auto">
        <h1 className="text-6xl font-moda">
          <PositionAnimatedText onScroll={true}>
            Hackathons
          </PositionAnimatedText>
        </h1>
        <div className="py-8 mt-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Mentorship */}
          <div className="text-center">
            <OpacityAnimatedElement delay={0.5}>
              <h2 className="text-primary text-5xl font-bold">350+</h2>
              <p className="text-gray-600 mt-2 text-lg">
                Teams Mentored
              </p>
            </OpacityAnimatedElement>
          </div>

          {/* Judging */}
          <div className="text-center">
            <OpacityAnimatedElement delay={0.7}>
              <h2 className="text-primary text-5xl font-bold">500+</h2>
              <p className="text-gray-600 mt-2 text-lg">
                Teams Judged
              </p>
            </OpacityAnimatedElement>
          </div>

          {/* Workshops */}
          <div className="text-center">
            <OpacityAnimatedElement delay={0.9}>
              <h2 className="text-primary text-5xl font-bold">10+</h2>
              <p className="text-gray-600 mt-2 text-lg">
                Workshops on Software Development and Cloud Technologies
              </p>
            </OpacityAnimatedElement>
          </div>

          {/* Hackers Supported */}
          <div className="text-center">
            <OpacityAnimatedElement delay={1.1}>
              <h2 className="text-primary text-5xl font-bold">2,100+</h2>
              <p className="text-gray-600 mt-2 text-lg">
                Hackers Supported
              </p>
            </OpacityAnimatedElement>
          </div>

          {/* Logistics */}
          <div className="text-center md:col-span-2">
            <OpacityAnimatedElement delay={1.3}>
              <h2 className="text-primary text-5xl font-bold">20+</h2>
              <p className="text-gray-600 mt-2 text-lg">
                Hackathons Contributed To
              </p>
            </OpacityAnimatedElement>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-12 text-center">
          <SlideInText onScroll={true} delay={1}>
            <p className="text-gray-700 leading-relaxed text-lg">
              Hackathons have been a significant part of my journey as a
              developer. Through mentoring, judging, technical workshops,
              engineering leadership, and event organization, I&apos;ve
              supported thousands of aspiring developers and hundreds of teams.
              I also help build the platforms and infrastructure that make
              these experiences possible.
            </p>
          </SlideInText>
        </div>
      </div>
    </div>
  );
};

export default HackathonsContribution;
