import personImage from "./assets/Images/man.svg";
function Ceo() {
    return (
        <section className="w-full bg-white py-20 px-6 lg:px-20 relative">

        
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

                {/* Left Image */}
                <div className="flex justify-center lg:justify-start">
                    <img
                        src={personImage}
                        alt="person"
                        className="w-[320px] md:w-95 rounded-3xl shadow-lg"
                    />
                </div>

                {/* Right Content */}
                <div className="text-center lg:text-left">

                    {/* Quote Icon */}
                    <div className="text-blue-300 text-7xl font-bold mb-6">“</div>

                    {/* Heading */}
                    <h2 className="text-4xl md:text-4xl font-bold text-gray-900 leading-snug">
                        Dedicated to help <br />
                        peoples design <br />
                        needs.
                    </h2>

                    {/* Paragraph */}
                    <p className="mt-6 text-gray-600 max-w-md">
                        Quis ipsum suspendisse ultrices gravida risus commodo viverra
                        maecenas accumsan lacus vel facilisis
                    </p>

                    {/* Author */}
                    <div className="flex items-center justify-center lg:justify-start gap-4 mt-8">
                        <div className="w-12 h-0.5 bg-gray-400"></div>
                        <p className="font-semibold text-gray-800">
                            Cathy Hills, CEO
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Ceo;