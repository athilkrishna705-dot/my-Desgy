import Article from "./assets/Images/article.png";
import Article1 from "./assets/Images/article2.png";
import Article2 from "./assets/Images/article3.png";

function Articles() {
    return (
        <section className="bg-[#f7f7f7] px-6 py-16">
            <p className="text-center uppercase tracking-[4px] text-blue-600">
                ARTICLES
            </p>
            <h2 className="mb-12 text-center text-5xl font-bold md:text-7xl">
                Our latest post.
            </h2>

            <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
                <div className="rounded-[30px] bg-white p-4 shadow">
                    <div className="relative">
                        <img
                            src={Article}
                            alt=""
                            className="h-72 w-full rounded-3xl object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <button className="absolute bottom-4 right-4 rounded-full bg-blue-600 px-6 py-3 text-white hover:bg-black transition">
                            5 min read
                        </button>
                    </div>
                    <h3 className="mt-6 text-2xl font-bold">
                        We Launch Delia Webflow this Week!
                    </h3>
                    <p className="mt-6 text-gray-500">Published on Startupon</p>
                    <p className="mt-2 text-gray-500">August 19, 2021</p>
                </div>

                <div className="rounded-[30px] bg-white p-4 shadow">
                    <div className="relative">
                        <img
                            src={Article1}
                            alt=""
                            className="h-72 w-full rounded-3xl object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <button className="absolute bottom-4 right-4 rounded-full bg-blue-600 px-6 py-3 text-white hover:bg-black transition">
                            5 min read
                        </button>
                    </div>
                    <h3 className="mt-6 text-2xl font-bold">
                        We Launch Delia Webflow this Week!
                    </h3>
                    <p className="mt-6 text-gray-500">Published on Startupon</p>
                    <p className="mt-2 text-gray-500">August 19, 2021</p>
                </div>

                <div className="rounded-[30px] bg-white p-4 shadow">
                    <div className="relative">
                        <img
                            src={Article2}
                            alt=""
                            className="h-72 w-full rounded-3xl object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <button className="absolute bottom-4 right-4 rounded-full bg-blue-600 px-6 py-3 text-white hover:bg-black transition">
                            5 min read
                        </button>
                    </div>
                    <h3 className="mt-6 text-2xl font-bold">
                        We Launch Delia Webflow this Week!
                    </h3>
                    <p className="mt-6 text-gray-500">Published on Startupon</p>
                    <p className="mt-2 text-gray-500">August 19, 2021</p>
                </div>
            </div>
        </section>
    );
}

export default Articles;