import { FaPenNib, FaCog, FaProjectDiagram } from "react-icons/fa";

export default function About() {
    return (
        <section className="bg-gray-100 py-20">
            <div className="max-w-6xl mx-auto px-6">

                {/* Title */}
                <div className="text-center mb-16">
                    <p className="text-blue-500 text-sm tracking-widest uppercase">
                        ABOUT US
                    </p>
                    <h2 className="text-4xl font-bold mt-2 text-black">
                        Know more about us.
                    </h2>
                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-10">

                    {/* Card 1 */}
                    <div className="bg-white p-8 rounded-2xl shadow-md hover:bg-black transition group">
                        <h3 className="text-xl font-semibold mb-6 text-black group-hover:text-white">
                            About us.
                        </h3>

                        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-500 text-white text-xl mb-6">
                            <FaPenNib />
                        </div>

                        <p className="text-gray-500 text-sm leading-relaxed mb-4">
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                            accusantium doloremque laudantium, totam rem
                        </p>

                        <a href="#" className="text-blue-500 text-sm font-medium">
                            Learn more →
                        </a>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white p-8 rounded-2xl shadow-md hover:bg-black transition group">
                        <h3 className="text-xl font-semibold mb-6 text-black group-hover:text-white">
                            Services.
                        </h3>

                        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-pink-300 text-white text-xl mb-6">
                            <FaCog />
                        </div>

                        <p className="text-gray-500 text-sm leading-relaxed mb-4">
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                            accusantium doloremque laudantium, totam rem
                        </p>

                        <a href="#" className="text-blue-500 text-sm font-medium">
                            Learn more →
                        </a>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white p-8 rounded-2xl shadow-md hover:bg-black transition group">
                        <h3 className="text-xl font-semibold mb-6 text-black group-hover:text-white">
                            Our work.
                        </h3>

                        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-orange-200 text-white text-xl mb-6">
                            <FaProjectDiagram />
                        </div>

                        <p className="text-gray-500 text-sm leading-relaxed mb-4">
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                            accusantium doloremque laudantium, totam rem
                        </p>

                        <a href="#" className="text-blue-500 text-sm font-medium">
                            Learn more →
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}