import heroImage from "./assets/Images/banner.svg";

function HeroSection() {
  return (
    <section className="w-full bg-white py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10">

        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">

          {/* Badge */}
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold mb-6">
            DESIGN AGENCY
          </span>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Dedicated to <br />
            bring your <br />
            ideas to life.
          </h1>

          {/* Button */}
          <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition">
            Get Started
          </button>

        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <img
            src={heroImage}
            alt="Design Illustration"
            className="w-[80%] md:w-[70%] lg:w-[90%]"
          />
        </div>

      </div>
    </section>
  );
}

export default HeroSection;