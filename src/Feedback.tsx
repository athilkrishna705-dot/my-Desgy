import Profile1 from "./assets/Images/pic1.svg";
import Profile2 from "./assets/Images/pic2.svg";
import Profile3 from "./assets/Images/pic3.svg";
function Feedback() {
  return (
    <section className="relative overflow-hidden bg-gray-100 px-6 py-24">
      {/* Background Quote */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 select-none font-serif text-[500px] text-blue-100">
        “
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl font-bold text-black">
            See what others are saying.
          </h2>
          <p className="mt-3 text-5xl text-gray-400">
            See what others are saying.
          </p>
          <p className="mt-3 text-5xl text-gray-300">
            See what others are saying.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-3">
          {/* Card 1 */}
          <div className="relative rounded-2xl bg-white p-8 shadow-lg">
            <div className="absolute -top-8 left-8">
              <img
                src={Profile1}
                alt="Robert Fox"
                className="h-16 w-16 rounded-full border-4 border-white shadow"
              />
            </div>

            <p className="mt-10 leading-relaxed text-gray-600">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour
            </p>

            <hr className="my-6" />

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-semibold">Robert Fox</h4>
                <p className="text-sm text-gray-500">CEO, Parkview Int.Ltd</p>
              </div>

              <div className="text-yellow-500 text-lg leading-none">★★★★★</div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative rounded-2xl bg-white p-8 shadow-lg">
            <div className="absolute -top-8 left-8">
              <img
                src={Profile2}
                alt="Leslie Alexander"
                className="h-16 w-16 rounded-full border-4 border-white shadow"
              />
            </div>

            <p className="mt-10 leading-relaxed text-gray-600">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour
            </p>

            <hr className="my-6" />

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-semibold">Leslie Alexander</h4>
                <p className="text-sm text-gray-500">CEO, Parkview Int.Ltd</p>
              </div>

              <div className="text-yellow-500 text-lg leading-none">★★★★★</div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative rounded-2xl bg-white p-8 shadow-lg">
            <div className="absolute -top-8 left-8">
              <img
                src={Profile3}
                alt="Cody Fisher"
                className="h-16 w-16 rounded-full border-4 border-white shadow"
              />
            </div>

            <p className="mt-10 leading-relaxed text-gray-600">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour
            </p>

            <hr className="my-6" />

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-semibold">Cody Fisher</h4>
                <p className="text-sm text-gray-500">CEO, Parkview Int.Ltd</p>
              </div>

              <div className="text-yellow-500 text-lg leading-none">★★★★★</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Feedback;