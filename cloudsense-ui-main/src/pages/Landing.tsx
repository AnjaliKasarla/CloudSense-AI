export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-black">

      {/* 🔝 NAVBAR */}
      <nav className="flex items-center justify-between px-10 py-5 border-b">
        <h1 className="text-xl font-bold">CloudSense AI</h1>

        <div className="flex gap-6 text-sm text-gray-600">
          <span>Features</span>
          <span>How it works</span>
          <span>Pricing</span>
        </div>

        <button
          onClick={() => (window.location.href = "/dashboard")}
          className="bg-blue-500 text-white px-5 py-2 rounded-lg"
        >
          Connect Cloud
        </button>
      </nav>

      {/* 🚀 HERO */}
      <section className="text-center mt-20 px-6">
        <h1 className="text-5xl font-bold leading-tight">
          AI-Powered <span className="text-blue-500">Multi-Cloud</span><br />
          Cost Optimization
        </h1>

        <p className="mt-6 text-gray-600 max-w-xl mx-auto">
          Reduce cloud spend by up to <span className="text-green-500 font-semibold">30%</span>.
          Connect AWS & Azure in seconds and find hidden savings instantly.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => (window.location.href = "/dashboard")}
            className="bg-blue-500 text-white px-6 py-3 rounded-xl"
          >
            Connect Cloud Account →
          </button>

          <button className="border px-6 py-3 rounded-xl">
            View Demo
          </button>
        </div>
      </section>

      {/* 💰 STATS CARD */}
      <section className="mt-20 px-10">
        <div className="bg-gray-100 rounded-2xl p-6 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-gray-500 text-sm">Total spend</p>
              <h2 className="text-2xl font-bold">₹35,000</h2>
              <p className="text-green-500 text-sm">+4.2% vs last month</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-gray-500 text-sm">Estimated savings</p>
              <h2 className="text-2xl font-bold text-green-500">₹25,000</h2>
              <p className="text-gray-500 text-sm">-30% vs last month</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-gray-500 text-sm">Resources scanned</p>
              <h2 className="text-2xl font-bold">1,284</h2>
              <p className="text-gray-500 text-sm">+128 vs last month</p>
            </div>

          </div>

          {/* Recommendations */}
          <div className="mt-6 space-y-3">
            <p>• AWS EC2 m5.xlarge — idle <span className="float-right text-green-500">₹5,000/mo</span></p>
            <p>• Azure VM D4s_v3 — overprovisioned <span className="float-right text-green-500">₹3,000/mo</span></p>
            <p>• AWS EBS 500GB — unused <span className="float-right text-green-500">₹1,200/mo</span></p>
          </div>
        </div>
      </section>

      {/* ⚡ FEATURES */}
      <section className="mt-20 px-10 text-center">
        <h2 className="text-3xl font-bold">Everything your FinOps team needs</h2>
        <p className="text-gray-500 mt-2">
          Built for engineers, finance and leadership
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-10">

          <div className="p-6 bg-gray-100 rounded-xl">
            <h3 className="font-semibold">Unified cost view</h3>
            <p className="text-sm text-gray-500 mt-2">
              AWS & Azure in one dashboard
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl">
            <h3 className="font-semibold">AI recommendations</h3>
            <p className="text-sm text-gray-500 mt-2">
              Detect idle resources automatically
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl">
            <h3 className="font-semibold">One-click optimize</h3>
            <p className="text-sm text-gray-500 mt-2">
              Apply savings instantly
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl">
            <h3 className="font-semibold">Secure access</h3>
            <p className="text-sm text-gray-500 mt-2">
              Read-only permissions
            </p>
          </div>

        </div>
      </section>

      {/* 🔵 CTA */}
      <section className="mt-20 px-10">
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white text-center p-10 rounded-2xl">
          <h2 className="text-3xl font-bold">Start saving in 60 seconds</h2>
          <p className="mt-3">
            Connect your cloud and get instant insights
          </p>

          <button
            onClick={() => (window.location.href = "/dashboard")}
            className="mt-6 bg-white text-black px-6 py-3 rounded-xl"
          >
            Connect Cloud Account →
          </button>
        </div>
      </section>

      {/* 🔚 FOOTER */}
      <footer className="mt-20 text-center text-gray-500 text-sm pb-6">
        © 2026 CloudSense AI. All rights reserved.
      </footer>

    </div>
  );
}