function People() {
  const people = [
    { name: "John Doe", role: "Co-founder", image: "src/assets/Images/avatar1.svg" },
    { name: "John Doe", role: "Co-founder", image: "src/assets/Images/avatar3.svg" },
    { name: "John Doe", role: "Co-founder", image: "src/assets/Images/avatar.svg" },
  ];

  return (
    <section className="bg-gray-50 py-16 overflow-hidden">
      <h2 className="mb-10 text-center text-4xl font-bold">
        We work in several verticals.
      </h2>

      <div className="overflow-hidden">
        <div className="flex w-max animate-slide gap-6">
          {[...people, ...people].map((person, i) => (
            <div
              key={i}
              className="w-70 rounded-3xl bg-white p-8 text-center shadow-md shrink-0"
            >
              <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-[40%]">
                <img src={person.image} alt={person.name} className="h-full w-full object-cover" />
                <div className="absolute bottom-0 left-1/2 flex h-14 w-14 -translate-x-1/2 translate-y-1/3 items-center justify-center rounded-full bg-white text-2xl font-bold text-blue-600 shadow">
                  in
                </div>
              </div>

              <h3 className="mt-8 text-3xl font-semibold">{person.name}</h3>
              <p className="text-xl text-gray-500">{person.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default People;