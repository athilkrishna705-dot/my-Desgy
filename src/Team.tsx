import team from "./assets/Images/teams.png";


export default function TeamSection() {
  return (
    <section className="relative bg-gray-100 pt-20 pb-40 text-center">
      
      {/* Heading */}
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-black leading-snug">
          Our team believes you deserve <br /> only the best.
        </h2>

        <p className="text-gray-500 mt-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor.
        </p>
      </div>

      {/* Blue background bottom */}
      <div className="absolute bottom-0 left-0 w-full h-56 bg-blue-900"></div>

      {/* Image Card */}
      <div className="relative max-w-5xl mx-auto px-6 mt-12">
        <img
          src={team}
          alt="team"
          className="rounded-2xl shadow-xl w-full object-cover"
        />
      </div>

    </section>
  );
}