function Hero() {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-6xl font-bold">
        AI Powered Cyber Security
      </h1>

      <p className="text-gray-400 mt-6 text-xl max-w-2xl">
        Protect your passwords, emails and websites using intelligent AI-powered
        cybersecurity tools.
      </p>

      <button className="mt-10 bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl text-lg font-semibold">
        Get Started
      </button>
    </section>
  );
}

export default Hero;