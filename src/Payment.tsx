function Pricing() {
  return (
    <section className="min-h-screen bg-[#f7f7f7] px-6 py-12">
      <h1 className="mx-auto max-w-5xl text-center text-5xl font-bold leading-tight md:text-7xl">
        Manage All Your Social Media Profiles From One Place.
      </h1>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-10 text-lg font-medium">
        <div>✓ Free 15-day trial</div>
        <div>✓ Unlimited Team Members</div>
        <div>✓ Cancel Anytime</div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-4">
        <span>Billed Yearly</span>
        <div className="flex h-8 w-14 items-center rounded-full bg-[#2b1f2d] px-1">
          <div className="h-6 w-6 rounded-full bg-white"></div>
        </div>
        <span>Billed Monthly</span>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl gap-8 md:grid-cols-3">
        {/* Agency */}
        <div className="rounded-[28px] border bg-white p-10 text-center shadow-sm">
          <h3 className="text-2xl font-semibold">Agency</h3>
          <h2 className="mt-4 text-7xl font-bold">$139</h2>
          <p className="mt-3 text-gray-500">per user, per yearly</p>

          <button className="mt-8 rounded-full border border-blue-600 px-8 py-4 font-semibold text-blue-600 hover:bg-blue-600 hover:text-white transition">
            Start My 15-day Trial
          </button>

          <div className="mx-auto my-8 h-px w-40 bg-gray-300"></div>

          <ul className="space-y-4 text-gray-500">
            <li>100 Social Profiles</li>
            <li>100 Scheduled Posts Per Profile</li>
            <li>800+ Templated</li>
            <li>Calendar View</li>
            <li>24/7 VIP Support</li>
          </ul>
        </div>

        {/* Startup */}
        <div className="rounded-[28px] border bg-[#032b5b] p-10 text-center text-white shadow-sm">
          <h3 className="text-2xl font-semibold">Startup</h3>
          <h2 className="mt-4 text-7xl font-bold">$41</h2>
          <p className="mt-3 text-gray-300">per user, per yearly</p>

          <button className="mt-8 rounded-full border border-blue-500 px-8 py-4 font-semibold text-white hover:bg-blue-500 transition">
            Start My 15-day Trial
          </button>

          <div className="mx-auto my-8 h-px w-40 bg-gray-400"></div>

          <ul className="space-y-4 text-gray-300">
            <li>5 Social Profiles</li>
            <li>5 Scheduled Posts Per Profile</li>
            <li>400+ Templated</li>
            <li>Calendar View</li>
            <li>24/7 Support</li>
          </ul>
        </div>

        {/* Business */}
        <div className="rounded-[28px] border bg-white p-10 text-center shadow-sm">
          <h3 className="text-2xl font-semibold">Business</h3>
          <h2 className="mt-4 text-7xl font-bold">$29</h2>
          <p className="mt-3 text-gray-500">per user, per yearly</p>

          <button className="mt-8 rounded-full border border-blue-600 px-8 py-4 font-semibold text-blue-600 hover:bg-blue-600 hover:text-white transition">
            Start My 15-day Trial
          </button>

          <div className="mx-auto my-8 h-px w-40 bg-gray-300"></div>

          <ul className="space-y-4 text-gray-500">
            <li>10 Social Profiles</li>
            <li>5 Scheduled Posts Per Profile</li>
            <li>600+ Templated</li>
            <li>Calendar View</li>
            <li>24/7 VIP Support</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Pricing;