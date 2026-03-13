import { Instagram } from "lucide-react";

import insta1 from "./assets/Images/insta1.png";
import insta2 from "./assets/Images/insta2.png";
import insta3 from "./assets/Images/insta3.png";
import insta4 from "./assets/Images/insta4.png";

function JoinUs() {
  return (
    <section className="bg-[#f7f7f7] px-6 py-20">
      <p className="text-center text-blue-600 uppercase tracking-[4px]">Join Us</p>

      <h2 className="mx-auto mt-4 max-w-4xl text-center text-5xl font-bold md:text-7xl">
        Take your business to the new level.
      </h2>

      <p className="mx-auto mt-6 max-w-3xl text-center text-xl text-gray-500">
        Craven omni memoria patriae zombieland clairvius narcisse religionis sunt diri undead
        historiarum. Golums, zombies unrelenting et Raimi fascinati beheading.
      </p>

      <div className="mx-auto mt-10 flex max-w-5xl overflow-hidden rounded-full bg-[#efefef]">
        <input
          type="text"
          placeholder="Your name"
          className="w-1/2 bg-transparent px-8 py-6 text-xl outline-none"
        />
        <input
          type="email"
          placeholder="Your email"
          className="w-1/2 border-l border-gray-300 bg-transparent px-8 py-6 text-xl outline-none"
        />
        <button className="m-3 rounded-full bg-blue-600 px-14 py-4 text-xl font-semibold text-white">
          Join!
        </button>
      </div>

      <div className="mx-auto mt-20 grid max-w-7xl gap-8 md:grid-cols-4">
        <div className="group relative overflow-hidden rounded-4xl">
          <img
            src={insta1}
            alt=""
            className="h-87.5 w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 transition group-hover:opacity-100"></div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
            <div className="text-5xl text-white"><Instagram /></div>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-4xl">
          <img
            src={insta2}
            alt=""
            className="h-87.5 w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 transition group-hover:opacity-100"></div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
            <div className="text-5xl text-white"><Instagram /></div>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-4xl">
          <img
            src={insta3}
            alt=""
            className="h-87.5 w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 transition group-hover:opacity-100"></div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
            <div className="text-5xl text-white"><Instagram /></div>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-4xl">
          <img
            src={insta4}
            alt=""
            className="h-87.5 w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 transition group-hover:opacity-100"></div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
            <div className="text-5xl text-white"><Instagram /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JoinUs;