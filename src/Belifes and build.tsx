import beliefImage from "./assets/Images/download.jpg";
import buildImage from "./assets/Images/Fondo De Primavera Fondo Verde Fondo Ecológico Fondo Verde Claro de Pantalla Imagen para Descarga Gratuita - Pngtree.jpg";

function Belifesandbuild() {
    return (
        <section className="w-full bg-gray-100 py-20 px-6 lg:px-20">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

                {/* Left Card */}
                <div
                    className="text-white p-10 rounded-3xl relative overflow-hidden"
                    style={{
                        backgroundImage: `url(${beliefImage})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}
                >

                    <p className="text-sm tracking-widest text-gray-300 mb-6">
                        BELIEFS
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                        Honesty and <br />
                        hard work <br />
                        are our <br />
                        beliefs.
                    </h2>

                    <p className="text-gray-300 mt-6 max-w-md">
                        Quis ipsum suspendisse ultrices gravida risus commodo viverra
                        maecenas accumsan lacus vel facilisis.
                    </p>

                    <button className="mt-8 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-full font-semibold">
                        Get Started
                    </button>


                </div>

                {/* Right Card */}
                <div className="text-white p-10 rounded-3xl relative overflow-hidden"
                    style={{
                        backgroundImage: `url(${buildImage})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}>

                    <p className="text-sm tracking-widest text-blue-600 mb-6">
                        BUILD
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold leading-tight text-black">
                        <span className="text-blue-600">Build</span> that <br />
                        great idea <br />
                        that you <br />
                        have.
                    </h2>

                    <p className="text-gray-700 mt-6 max-w-md">
                        Quis ipsum suspendisse ultrices gravida risus commodo viverra
                        maecenas accumsan lacus vel facilisis.
                    </p>

                    <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold">
                        Learn more
                    </button>


                </div>

            </div>
        </section>
    );
}

export default Belifesandbuild;