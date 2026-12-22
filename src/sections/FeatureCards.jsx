import { abilities } from "../constants";
import TitleHeader from "../components/TitleHeader";

const FeatureCards = () => (
  <section id="about" className="w-full section-padding">
    <div className="w-full">
      <TitleHeader
        title="Curious about how things work."
        sub="// A LITTLE ABOUT ME"
      />
      <p className="text-white-50 text-lg md:text-xl leading-relaxed max-w-4xl mx-auto text-center mt-10">
        I’m a B.Tech Computer Science graduate interested in backend
        engineering and systems. I like working close to the fundamentals:
        APIs, databases, networking, Linux, containers, and the code that
        connects them. Outside the terminal, I’m usually listening to
        alternative rock, punk, or synth-heavy music.
      </p>
      <div className="mx-auto grid-3-cols mt-14">
        {abilities.map(({ imgPath, title, desc }) => (
          <div
            key={title}
            className="card-border rounded-xl p-8 flex flex-col gap-4"
          >
            <div className="size-14 flex items-center justify-center rounded-full">
              <img src={imgPath} alt="" />
            </div>
            <h3 className="text-white text-2xl font-semibold mt-2">{title}</h3>
            <p className="text-white-50 text-lg">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeatureCards;
