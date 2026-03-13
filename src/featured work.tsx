import { useState } from "react";

function FeaturedWorks() {
  const items = [
    {
      image: "src/assets/Images/3Dwallpaper.jpg",
      title: "Mobile app 3d wallpaper.",
    },
    {
      image: "src/assets/Images/design.jpg",
      title: "Brand design for a computer brand.",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((current + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrent((current - 1 + items.length) % items.length);
  };

  return (
    <section className="bg-blue-900 px-6 py-16 text-white">
      <h2 className="mb-12 text-center text-5xl font-bold">Featured works.</h2>

      <div className="mx-auto flex max-w-6xl items-center gap-6">
        <button
          onClick={prevSlide}
          className="rounded-2xl bg-white/20 px-4 py-3 text-3xl"
        >
          ‹
        </button>

        <div className="flex-1 overflow-hidden rounded-[30px] bg-white/10 p-4">
          <img
            src={items[current].image}
            alt={items[current].title}
            className="h-112.5 w-full rounded-3xl object-cover"
          />
          <h3 className="mt-6 text-4xl font-semibold">{items[current].title}</h3>
        </div>

        <button
          onClick={nextSlide}
          className="rounded-2xl bg-white/20 px-4 py-3 text-3xl"
        >
          ›
        </button>
      </div>
    </section>
  );
}

export default FeaturedWorks;