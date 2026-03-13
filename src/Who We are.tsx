import Yoga from "./assets/Images/banner2.svg";
function Hero() {
  return (
    <section className="w-full bg-gray-100 py-12 px-6">
      <div className="max-w-7xl mx-auto bg-blue-600 rounded-3xl overflow-hidden flex flex-col md:flex-row items-center justify-between p-10 md:p-16">

        {/* Left Content */}
        <div className="text-white max-w-xl">
          <p className="uppercase tracking-widest text-sm mb-4">
            Who we are
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            We are a digital agency that builds amazing products.
          </h1>

          <button className="bg-blue-400 hover:bg-blue-500 px-8 py-3 rounded-full font-medium transition">
            Get started
          </button>
        </div>

        {/* Right Image */}
        <div className="mt-10 md:mt-0">
          <img
            src={Yoga}
            alt="hero"
            className="w-87.5 md:w-112.5"
          />
        </div>

      </div>
    </section>
  );
}
export default Hero;