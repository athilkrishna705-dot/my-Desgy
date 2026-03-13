import { Facebook, Twitter, Instagram } from "lucide-react";

function Footer() {
    return (
        <footer className="bg-black text-white">
            <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
                {/* Top Section */}
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
                    {/* Brand + Social */}
                    <div className="lg:col-span-1">
                        <h2 className="text-4xl font-semibold tracking-tight">
                            Desgy Solutions
                        </h2>

                        <div className="mt-10 flex items-center gap-4">
                            <a
                                href="#"
                                className="flex h-16 w-16 items-center justify-center rounded-full bg-[#3f3f3f] transition hover:bg-[#555]"
                            >
                                <Facebook className="h-7 w-7 text-white" />
                            </a>
                            <a
                                href="#"
                                className="flex h-16 w-16 items-center justify-center rounded-full bg-[#3f3f3f] transition hover:bg-[#555]"
                            >
                                <Twitter className="h-7 w-7 text-white" />
                            </a>
                            <a
                                href="#"
                                className="flex h-16 w-16 items-center justify-center rounded-full bg-[#3f3f3f] transition hover:bg-[#555]"
                            >
                                <Instagram className="h-7 w-7 text-white" />
                            </a>
                        </div>
                    </div>

                    {/* Menu */}
                    <div>
                        <h3 className="text-2xl font-semibold">Menu</h3>
                        <ul className="mt-8 space-y-5 text-xl text-white/95">
                            <li><a href="#" className="hover:text-gray-300">Home</a></li>
                            <li><a href="#" className="hover:text-gray-300">Popular</a></li>
                            <li><a href="#" className="hover:text-gray-300">About</a></li>
                            <li><a href="#" className="hover:text-gray-300">Contact</a></li>
                        </ul>
                    </div>

                    {/* Category */}
                    <div>
                        <h3 className="text-2xl font-semibold">Category</h3>
                        <ul className="mt-8 space-y-5 text-xl text-white/95">
                            <li><a href="#" className="hover:text-gray-300">Design</a></li>
                            <li><a href="#" className="hover:text-gray-300">Mockup</a></li>
                            <li><a href="#" className="hover:text-gray-300">View all</a></li>
                            <li><a href="#" className="hover:text-gray-300">Log In</a></li>
                        </ul>
                    </div>

                    {/* Pages */}
                    <div>
                        <h3 className="text-2xl font-semibold">Pages</h3>
                        <ul className="mt-8 space-y-5 text-xl text-white/95">
                            <li><a href="#" className="hover:text-gray-300">404</a></li>
                            <li><a href="#" className="hover:text-gray-300">Instructions</a></li>
                            <li><a href="#" className="hover:text-gray-300">License</a></li>
                        </ul>
                    </div>

                    {/* Others */}
                    <div>
                        <h3 className="text-2xl font-semibold">Others</h3>
                        <ul className="mt-8 space-y-5 text-xl text-white/95">
                            <li><a href="#" className="hover:text-gray-300">Styleguide</a></li>
                            <li><a href="#" className="hover:text-gray-300">Changelog</a></li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-14 border-t border-white/30"></div>

                {/* Bottom Section */}
                <div className="flex flex-col gap-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
                    <p className="text-lg text-white/85">
                        @2023 - All Rights Reserved by Adminmart.com. Distributed by ThemeWagon
                    </p>

                    <div className="flex flex-col items-center gap-3 text-lg text-white/85 sm:flex-row sm:gap-6">
                        <a href="#" className="hover:text-white">
                            Privacy policy
                        </a>
                        <span className="hidden text-white/40 sm:inline">|</span>
                        <a href="#" className="hover:text-white">
                            Terms &amp; conditions
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
export default Footer;