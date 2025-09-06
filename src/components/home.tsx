import React from "react";
import HeroSection from "./HeroSection";
import VideoSection from "./VideoSection";
import Navbar from "./Navbar";
import EnergyInfrastructureDashboard from "./UserDashboard/EnergyInfrastructureDashboard";
import { Button } from "./ui/button";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section with AI-generated background */}
      <HeroSection />

      {/* Strategic Partnerships Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong mb-6">
            Strategic Partnerships Driving Continental Transformation
          </h2>
          <p className="text-lg text-text-muted max-w-4xl mx-auto leading-relaxed">
            TEIC collaborates with industry titans like Oando, Century Energy,
            and leading financial institutions to bridge the $2.5 trillion
            infrastructure gap across Africa. Our coalition approach ensures
            projects move from concept to completion with unprecedented speed
            and scale.
          </p>
        </div>

        {/* Partnership Stats - Animated Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
          <div className="glass-card p-6 rounded-2xl text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="text-4xl font-bold text-primary-grad-start mb-2 group-hover:scale-110 transition-transform duration-300">
              $45B+
            </div>
            <div className="text-text-muted">Infrastructure Pipeline</div>
          </div>
          <div className="glass-card p-6 rounded-2xl text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="text-4xl font-bold text-blue-1 mb-2 group-hover:scale-110 transition-transform duration-300">
              23
            </div>
            <div className="text-text-muted">African Countries</div>
          </div>
          <div className="glass-card p-6 rounded-2xl text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="text-4xl font-bold text-accent-purple mb-2 group-hover:scale-110 transition-transform duration-300">
              150+
            </div>
            <div className="text-text-muted">Active Projects</div>
          </div>
          <div className="glass-card p-6 rounded-2xl text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="text-4xl font-bold text-primary-grad-end mb-2 group-hover:scale-110 transition-transform duration-300">
              85%
            </div>
            <div className="text-text-muted">Success Rate</div>
          </div>
        </div>
      </div>

      {/* The Cost of Inaction - Full Height Vertical Card Sequence */}
      <div className="relative">
        {/* Section Header */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong mb-6">
            The Cost of Inaction is Too High
          </h2>
          <p className="text-lg text-text-muted max-w-3xl mx-auto leading-relaxed">
            Energy poverty. Lost GDP potential. Missed export opportunities.
            TEIC partners with trusted leaders like Oando and Century to
            accelerate resilient, future-ready infrastructure that positions
            Africa as a global energy leader.
          </p>
        </div>

        {/* Vertical Card Sequence */}
        <div
          className="vertical-card-sequence snap-y snap-mandatory overflow-y-auto scrollbar-hide"
          style={{ height: "100vh" }}
        >
          {/* Progress Indicator */}
          <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-20 space-y-2">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
              <button
                key={index}
                className="w-2 h-8 bg-white/30 hover:bg-white/50 rounded-full transition-all duration-300 cursor-pointer"
                onClick={() => {
                  const card = document.getElementById(`card-${index}`);
                  if (card) card.scrollIntoView({ behavior: "smooth" });
                }}
              />
            ))}
          </div>

          {/* Scroll Hint */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 pointer-events-none">
            <div className="w-full h-16 bg-gradient-to-t from-transparent to-white/20 rounded-full"></div>
          </div>

          {/* Pipeline Infrastructure Card */}
          <div
            id="card-0"
            className="snap-start flex items-center justify-center min-h-screen px-6"
          >
            <div className="relative overflow-hidden bg-blue-900 p-12 rounded-3xl w-full max-w-5xl min-h-[75vh] flex flex-col justify-center shadow-glass hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out group">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none"></div>

              {/* Vector illustration */}
              <div className="absolute top-8 right-8 opacity-15 group-hover:opacity-20 transition-opacity duration-300">
                <svg
                  width="120"
                  height="80"
                  viewBox="0 0 120 80"
                  fill="none"
                  className="text-white"
                >
                  <path
                    d="M10 40 L110 40 M20 35 L20 45 M40 35 L40 45 M60 35 L60 45 M80 35 L80 45 M100 35 L100 45"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <rect
                    x="15"
                    y="30"
                    width="10"
                    height="20"
                    rx="2"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <rect
                    x="35"
                    y="30"
                    width="10"
                    height="20"
                    rx="2"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <rect
                    x="55"
                    y="30"
                    width="10"
                    height="20"
                    rx="2"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <rect
                    x="75"
                    y="30"
                    width="10"
                    height="20"
                    rx="2"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <rect
                    x="95"
                    y="30"
                    width="10"
                    height="20"
                    rx="2"
                    fill="currentColor"
                    opacity="0.7"
                  />
                </svg>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">
                Pipeline Infrastructure
              </h3>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed relative z-10">
                Connecting gas reserves to markets across 15,000km of strategic
                corridors, enabling $12B in annual export potential. Critical
                for energy security and economic growth across West and Central
                Africa.
              </p>
              <div className="space-y-4 relative z-10">
                <div className="bg-blue-800/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-blue-200">
                      Trans-Saharan Pipeline
                    </span>
                    <span className="text-lg font-semibold text-white">
                      4,128km
                    </span>
                  </div>
                  <p className="text-sm text-blue-300">
                    Nigeria-Algeria-Europe gas corridor, 30 bcm/year capacity
                  </p>
                </div>
                <div className="bg-blue-800/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-blue-200">
                      West African Gas Pipeline
                    </span>
                    <span className="text-lg font-semibold text-white">
                      678km
                    </span>
                  </div>
                  <p className="text-sm text-blue-300">
                    Serving Ghana, Togo, Benin with Nigerian gas supply
                  </p>
                </div>
                <div className="bg-blue-800/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-blue-200">
                      East African Crude Pipeline
                    </span>
                    <span className="text-lg font-semibold text-white">
                      1,443km
                    </span>
                  </div>
                  <p className="text-sm text-blue-300">
                    Uganda-Tanzania crude oil export route, 216,000 bpd capacity
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-blue-700">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-white">$45B</div>
                      <div className="text-sm text-blue-300">
                        Investment Required
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">23</div>
                      <div className="text-sm text-blue-300">
                        Countries Connected
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FPSO & Offshore Assets Card */}
          <div
            id="card-1"
            className="snap-start flex items-center justify-center min-h-screen px-6"
          >
            <div className="relative overflow-hidden bg-yellow-500 p-12 rounded-3xl w-full max-w-5xl min-h-[75vh] flex flex-col justify-center shadow-glass hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out group">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none"></div>

              {/* Vector illustration */}
              <div className="absolute top-8 right-8 opacity-20 group-hover:opacity-30 transition-all duration-300 group-hover:scale-105">
                <svg
                  width="140"
                  height="90"
                  viewBox="0 0 140 90"
                  fill="none"
                  className="text-yellow-900"
                >
                  <ellipse
                    cx="70"
                    cy="45"
                    rx="60"
                    ry="15"
                    fill="currentColor"
                    opacity="0.3"
                  />
                  <rect
                    x="20"
                    y="30"
                    width="100"
                    height="30"
                    rx="15"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <rect
                    x="60"
                    y="20"
                    width="20"
                    height="40"
                    rx="2"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <circle
                    cx="70"
                    cy="15"
                    r="8"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <path
                    d="M30 35 L30 25 M110 35 L110 25"
                    stroke="currentColor"
                    strokeWidth="2"
                    opacity="0.8"
                  />
                </svg>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-yellow-900 mb-6 relative z-10">
                FPSO & Offshore Assets
              </h3>
              <p className="text-xl text-yellow-800 mb-8 leading-relaxed relative z-10">
                Floating Production Storage and Offloading units strategically
                positioned to unlock deepwater reserves worth $180B. Essential
                for accessing ultra-deep water fields beyond traditional
                platforms.
              </p>
              <div className="space-y-4 relative z-10">
                <div className="bg-yellow-600/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-yellow-700">
                      Active FPSO Units
                    </span>
                    <span className="text-lg font-semibold text-yellow-900">
                      47
                    </span>
                  </div>
                  <p className="text-sm text-yellow-800">
                    Operating across Nigeria, Angola, Ghana, and Equatorial
                    Guinea
                  </p>
                </div>
                <div className="bg-yellow-600/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-yellow-700">
                      Daily Production Capacity
                    </span>
                    <span className="text-lg font-semibold text-yellow-900">
                      2.8M bbl
                    </span>
                  </div>
                  <p className="text-sm text-yellow-800">
                    Combined oil and condensate production from deepwater fields
                  </p>
                </div>
                <div className="bg-yellow-600/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-yellow-700">
                      Planned Installations
                    </span>
                    <span className="text-lg font-semibold text-yellow-900">
                      23
                    </span>
                  </div>
                  <p className="text-sm text-yellow-800">
                    New FPSO projects scheduled for 2024-2028 deployment
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-yellow-700">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-yellow-900">
                        1,500m+
                      </div>
                      <div className="text-xs text-yellow-800">Water Depth</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-yellow-900">
                        25yr
                      </div>
                      <div className="text-xs text-yellow-800">
                        Avg Lifespan
                      </div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-yellow-900">
                        $3.2B
                      </div>
                      <div className="text-xs text-yellow-800">Avg Cost</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gas Processing Plants Card */}
          <div
            id="card-2"
            className="snap-start flex items-center justify-center min-h-screen px-6"
          >
            <div className="relative overflow-hidden bg-orange-500 p-12 rounded-3xl w-full max-w-5xl min-h-[75vh] flex flex-col justify-center shadow-glass hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out group">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none"></div>

              {/* Vector illustration */}
              <div className="absolute top-8 right-8 opacity-20 group-hover:opacity-30 transition-all duration-300 group-hover:scale-105">
                <svg
                  width="130"
                  height="100"
                  viewBox="0 0 130 100"
                  fill="none"
                  className="text-orange-900"
                >
                  <circle
                    cx="30"
                    cy="70"
                    r="25"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r="25"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <circle
                    cx="100"
                    cy="70"
                    r="25"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <rect
                    x="60"
                    y="20"
                    width="10"
                    height="50"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="80"
                    y="15"
                    width="8"
                    height="55"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <rect
                    x="90"
                    y="25"
                    width="6"
                    height="45"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <path
                    d="M20 45 L110 45"
                    stroke="currentColor"
                    strokeWidth="3"
                    opacity="0.5"
                  />
                </svg>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-orange-900 mb-6 relative z-10">
                Gas Processing Plants
              </h3>
              <p className="text-xl text-orange-800 mb-8 leading-relaxed relative z-10">
                Midstream facilities converting raw gas into market-ready
                products. Critical infrastructure for monetizing associated gas
                and reducing flaring.
              </p>
              <div className="space-y-4 relative z-10">
                <div className="bg-orange-600/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-orange-700">
                      Active Plants
                    </span>
                    <span className="text-lg font-semibold text-orange-900">
                      12
                    </span>
                  </div>
                  <p className="text-sm text-orange-800">
                    Major facilities in Bonny, Escravos, Utorogu, and
                    Obiafu-Obrikom
                  </p>
                </div>
                <div className="bg-orange-600/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-orange-700">
                      Total Capacity
                    </span>
                    <span className="text-lg font-semibold text-orange-900">
                      4.5B scf/d
                    </span>
                  </div>
                  <p className="text-sm text-orange-800">
                    Combined processing capacity for natural gas and NGLs
                  </p>
                </div>
                <div className="bg-orange-600/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-orange-700">
                      Utilization Rate
                    </span>
                    <span className="text-lg font-semibold text-orange-900">
                      73%
                    </span>
                  </div>
                  <p className="text-sm text-orange-800">
                    Current operational efficiency with expansion potential
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-orange-700">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-orange-900">
                        2.1B scf/d
                      </div>
                      <div className="text-xs text-orange-800">
                        Gas Flared Annually
                      </div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-orange-900">
                        $8.2B
                      </div>
                      <div className="text-xs text-orange-800">
                        Lost Revenue
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* LNG Export Terminals Card */}
          <div
            id="card-3"
            className="snap-start flex items-center justify-center min-h-screen px-6"
          >
            <div className="relative overflow-hidden bg-red-400 p-12 rounded-3xl w-full max-w-5xl min-h-[75vh] flex flex-col justify-center shadow-glass hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out group">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none"></div>

              {/* Vector illustration */}
              <div className="absolute top-8 right-8 opacity-20 group-hover:opacity-30 transition-all duration-300 group-hover:scale-105">
                <svg
                  width="150"
                  height="80"
                  viewBox="0 0 150 80"
                  fill="none"
                  className="text-red-800"
                >
                  <rect
                    x="10"
                    y="40"
                    width="80"
                    height="30"
                    rx="5"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <rect
                    x="90"
                    y="35"
                    width="50"
                    height="40"
                    rx="8"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <path
                    d="M90 55 L110 55"
                    stroke="currentColor"
                    strokeWidth="4"
                    opacity="0.8"
                  />
                  <circle
                    cx="125"
                    cy="55"
                    r="8"
                    fill="currentColor"
                    opacity="0.5"
                  />
                  <path
                    d="M10 25 L90 25 M10 75 L90 75"
                    stroke="currentColor"
                    strokeWidth="2"
                    opacity="0.4"
                  />
                  <rect
                    x="20"
                    y="20"
                    width="4"
                    height="10"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <rect
                    x="40"
                    y="20"
                    width="4"
                    height="10"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <rect
                    x="60"
                    y="20"
                    width="4"
                    height="10"
                    fill="currentColor"
                    opacity="0.6"
                  />
                </svg>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-red-900 mb-6 relative z-10">
                LNG Export Terminals
              </h3>
              <p className="text-xl text-red-800 mb-8 leading-relaxed relative z-10">
                Terminals unlocking global market access and forex inflows.
                Gateway to international energy markets and economic
                diversification.
              </p>
              <div className="space-y-4 relative z-10">
                <div className="bg-red-500/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-red-700">
                      Operational Terminals
                    </span>
                    <span className="text-lg font-semibold text-red-900">
                      4
                    </span>
                  </div>
                  <p className="text-sm text-red-800">
                    Bonny Island, Brass Island, and planned Olokola terminals
                  </p>
                </div>
                <div className="bg-red-500/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-red-700">
                      Export Capacity
                    </span>
                    <span className="text-lg font-semibold text-red-900">
                      22 MTPA
                    </span>
                  </div>
                  <p className="text-sm text-red-800">
                    Million tonnes per annum liquefaction capacity
                  </p>
                </div>
                <div className="bg-red-500/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-red-700">
                      Expansion Projects
                    </span>
                    <span className="text-lg font-semibold text-red-900">
                      2
                    </span>
                  </div>
                  <p className="text-sm text-red-800">
                    Train 7 and floating LNG projects under development
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-red-700">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-red-900">$15B</div>
                      <div className="text-xs text-red-800">
                        Annual Export Value
                      </div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-red-900">35%</div>
                      <div className="text-xs text-red-800">
                        Global Market Share
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Refinery Operations Card */}
          <div
            id="card-4"
            className="snap-start flex items-center justify-center min-h-screen px-6"
          >
            <div className="relative overflow-hidden bg-gray-700 p-12 rounded-3xl w-full max-w-5xl min-h-[75vh] flex flex-col justify-center shadow-glass hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out group">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none"></div>

              {/* Vector illustration */}
              <div className="absolute top-8 right-8 opacity-15 group-hover:opacity-25 transition-all duration-300 group-hover:scale-105">
                <svg
                  width="140"
                  height="100"
                  viewBox="0 0 140 100"
                  fill="none"
                  className="text-white"
                >
                  <rect
                    x="20"
                    y="60"
                    width="100"
                    height="30"
                    rx="5"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <rect
                    x="30"
                    y="20"
                    width="12"
                    height="40"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="50"
                    y="15"
                    width="12"
                    height="45"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="70"
                    y="25"
                    width="12"
                    height="35"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="90"
                    y="10"
                    width="12"
                    height="50"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="110"
                    y="30"
                    width="12"
                    height="30"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <ellipse
                    cx="70"
                    cy="90"
                    rx="50"
                    ry="8"
                    fill="currentColor"
                    opacity="0.3"
                  />
                </svg>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">
                Refinery Operations
              </h3>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed relative z-10">
                Downstream processing facilities converting crude oil into
                refined products. Critical for domestic fuel security and
                petrochemical feedstock.
              </p>
              <div className="space-y-4 relative z-10">
                <div className="bg-gray-600/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-gray-300">
                      Total Capacity
                    </span>
                    <span className="text-lg font-semibold text-white">
                      1.2M bpd
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">
                    Combined capacity across Port Harcourt, Warri, and Kaduna
                    refineries
                  </p>
                </div>
                <div className="bg-gray-600/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-gray-300">
                      Current Utilization
                    </span>
                    <span className="text-lg font-semibold text-white">
                      68%
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">
                    Operational efficiency with ongoing rehabilitation programs
                  </p>
                </div>
                <div className="bg-gray-600/30 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg text-gray-300">
                      Dangote Refinery
                    </span>
                    <span className="text-lg font-semibold text-white">
                      650k bpd
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">
                    World's largest single-train refinery now operational
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-500">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-white">$25B</div>
                      <div className="text-xs text-gray-400">
                        Import Bill Savings
                      </div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-white">300k</div>
                      <div className="text-xs text-gray-400">Jobs Created</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Onshore Oil Fields Card */}
          <div
            id="card-5"
            className="snap-start flex items-center justify-center min-h-screen px-6"
          >
            <div className="relative overflow-hidden bg-yellow-600 p-12 rounded-3xl w-full max-w-5xl min-h-[75vh] flex flex-col justify-center shadow-glass hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out group">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none"></div>

              {/* Vector illustration */}
              <div className="absolute top-8 right-8 opacity-20 group-hover:opacity-30 transition-all duration-300 group-hover:scale-105">
                <svg
                  width="120"
                  height="100"
                  viewBox="0 0 120 100"
                  fill="none"
                  className="text-yellow-900"
                >
                  <ellipse
                    cx="60"
                    cy="85"
                    rx="40"
                    ry="10"
                    fill="currentColor"
                    opacity="0.3"
                  />
                  <rect
                    x="55"
                    y="40"
                    width="10"
                    height="45"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <circle
                    cx="60"
                    cy="35"
                    r="8"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <path
                    d="M45 25 Q60 15 75 25"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    opacity="0.6"
                  />
                  <rect
                    x="40"
                    y="70"
                    width="40"
                    height="15"
                    rx="3"
                    fill="currentColor"
                    opacity="0.5"
                  />
                  <path
                    d="M20 90 L100 90"
                    stroke="currentColor"
                    strokeWidth="2"
                    opacity="0.4"
                  />
                  <circle
                    cx="25"
                    cy="88"
                    r="3"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <circle
                    cx="95"
                    cy="88"
                    r="3"
                    fill="currentColor"
                    opacity="0.6"
                  />
                </svg>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-yellow-900 mb-6 relative z-10">
                Onshore Oil Fields
              </h3>
              <p className="text-xl text-yellow-800 mb-8 leading-relaxed relative z-10">
                Mature & marginal fields supporting supply stability.
              </p>
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="text-lg text-yellow-700">
                    Producing Fields
                  </span>
                  <span className="text-lg font-semibold text-yellow-900">
                    36
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg text-yellow-700">Avg Output</span>
                  <span className="text-lg font-semibold text-yellow-900">
                    820k bpd
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Subsea Infrastructure Card */}
          <div
            id="card-6"
            className="snap-start flex items-center justify-center min-h-screen px-6"
          >
            <div className="relative overflow-hidden bg-blue-800 p-12 rounded-3xl w-full max-w-5xl min-h-[75vh] flex flex-col justify-center shadow-glass hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out group">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none"></div>

              {/* Vector illustration */}
              <div className="absolute top-8 right-8 opacity-15 group-hover:opacity-25 transition-all duration-300 group-hover:scale-105">
                <svg
                  width="140"
                  height="90"
                  viewBox="0 0 140 90"
                  fill="none"
                  className="text-white"
                >
                  <path
                    d="M10 70 Q30 60 50 65 Q70 70 90 60 Q110 50 130 55"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                    opacity="0.6"
                  />
                  <path
                    d="M10 75 Q30 65 50 70 Q70 75 90 65 Q110 55 130 60"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    opacity="0.5"
                  />
                  <circle
                    cx="20"
                    cy="72"
                    r="4"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <circle
                    cx="60"
                    cy="67"
                    r="4"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <circle
                    cx="100"
                    cy="62"
                    r="4"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="15"
                    y="60"
                    width="10"
                    height="20"
                    rx="2"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <rect
                    x="55"
                    y="55"
                    width="10"
                    height="20"
                    rx="2"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <rect
                    x="95"
                    y="50"
                    width="10"
                    height="20"
                    rx="2"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <ellipse
                    cx="70"
                    cy="85"
                    rx="60"
                    ry="3"
                    fill="currentColor"
                    opacity="0.3"
                  />
                </svg>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">
                Subsea Infrastructure
              </h3>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed relative z-10">
                Flowlines, risers, umbilicals from deepwater hubs.
              </p>
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="text-lg text-blue-200">Installed</span>
                  <span className="text-lg font-semibold text-white">
                    4,600 km
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg text-blue-200">Planned</span>
                  <span className="text-lg font-semibold text-white">
                    750 km
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Pipeline Expansion Projects Card */}
          <div
            id="card-7"
            className="snap-start flex items-center justify-center min-h-screen px-6"
          >
            <div className="relative overflow-hidden bg-orange-600 p-12 rounded-3xl w-full max-w-5xl min-h-[75vh] flex flex-col justify-center shadow-glass hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out group">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none"></div>

              {/* Vector illustration */}
              <div className="absolute top-8 right-8 opacity-20 group-hover:opacity-30 transition-all duration-300 group-hover:scale-105">
                <svg
                  width="130"
                  height="90"
                  viewBox="0 0 130 90"
                  fill="none"
                  className="text-orange-900"
                >
                  <rect
                    x="10"
                    y="40"
                    width="110"
                    height="8"
                    rx="4"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <rect
                    x="15"
                    y="35"
                    width="8"
                    height="18"
                    rx="2"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="35"
                    y="35"
                    width="8"
                    height="18"
                    rx="2"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="55"
                    y="35"
                    width="8"
                    height="18"
                    rx="2"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="75"
                    y="35"
                    width="8"
                    height="18"
                    rx="2"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="95"
                    y="35"
                    width="8"
                    height="18"
                    rx="2"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="115"
                    y="35"
                    width="8"
                    height="18"
                    rx="2"
                    fill="currentColor"
                    opacity="0.8"
                  />
                  <rect
                    x="20"
                    y="60"
                    width="30"
                    height="15"
                    rx="3"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <rect
                    x="80"
                    y="60"
                    width="30"
                    height="15"
                    rx="3"
                    fill="currentColor"
                    opacity="0.7"
                  />
                  <circle
                    cx="35"
                    cy="67"
                    r="3"
                    fill="currentColor"
                    opacity="0.9"
                  />
                  <circle
                    cx="95"
                    cy="67"
                    r="3"
                    fill="currentColor"
                    opacity="0.9"
                  />
                </svg>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-orange-900 mb-6 relative z-10">
                Pipeline Expansion Projects
              </h3>
              <p className="text-xl text-orange-800 mb-8 leading-relaxed relative z-10">
                New corridors reducing transport bottlenecks.
              </p>
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="text-lg text-orange-700">
                    Under Construction
                  </span>
                  <span className="text-lg font-semibold text-orange-900">
                    1,780 km
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg text-orange-700">Planned</span>
                  <span className="text-lg font-semibold text-orange-900">
                    2,100 km
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Spacer to ensure proper flow after vertical cards */}
        <div className="py-20"></div>
      </div>

      {/* Video Section with platform introduction */}
      <VideoSection />

      {/* Energy Infrastructure Dashboard */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong mb-6">
            Africa's Energy Infrastructure Command Center
          </h2>
          <p className="text-lg text-text-muted max-w-3xl mx-auto leading-relaxed">
            Navigate underserved energy corridors, identify FPSO and pipeline
            gaps, and visualize demand-vs-deficit opportunities across the
            continent. Real-time data for strategic decision-making.
          </p>
        </div>
        <div className="glass-card p-8 rounded-3xl">
          <EnergyInfrastructureDashboard />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        {/* Subscription Tiers Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong mb-6">
            Choose Your Access Level
          </h2>
          <p className="text-lg text-text-muted max-w-3xl mx-auto leading-relaxed">
            From essential market intelligence to executive coalition
            membership, select the tier that matches your strategic needs and
            unlock Africa's energy infrastructure opportunities.
          </p>
        </div>

        {/* Feature cards with subscription tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-3xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group relative">
            <div className="absolute top-4 right-4 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
              FREE
            </div>
            <div className="h-16 w-16 bg-gradient-to-br from-primary-grad-start to-primary-grad-end rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <div className="h-8 w-8 bg-white rounded-full opacity-80"></div>
            </div>
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-text-strong">₦0</div>
              <div className="text-sm text-text-muted">per month</div>
            </div>
            <h3 className="text-xl font-bold text-text-strong mb-4">
              One Dashboard
            </h3>
            <p className="text-text-muted leading-relaxed mb-6">
              Access foundational data on Africa's energy infrastructure
              corridors. View public asset information and strategic project
              locations across the continent.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Continental infrastructure overview</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Energy corridor mapping</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Strategic asset locations</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Market intelligence reports</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 rounded-3xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group relative">
            <div className="absolute top-4 right-4 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
              PREMIUM
            </div>
            <div className="h-16 w-16 bg-gradient-to-br from-blue-1 to-blue-2 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <div className="h-8 w-8 bg-white rounded-full opacity-80"></div>
            </div>
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-text-strong">₦25,000</div>
              <div className="text-sm text-text-muted">per month</div>
            </div>
            <h3 className="text-xl font-bold text-text-strong mb-4">
              Strategic Investment Intelligence
            </h3>
            <p className="text-text-muted leading-relaxed mb-6">
              Deep-dive analytics on infrastructure gaps, financing
              opportunities, and real-time project performance across Africa's
              energy landscape.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>All Essential features</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Infrastructure gap analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Financing opportunity mapping</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Real-time project tracking</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Strategic partnership insights</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 rounded-3xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group relative">
            <div className="absolute top-4 right-4 bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-semibold">
              ENTERPRISE
            </div>
            <div className="h-16 w-16 bg-gradient-to-br from-accent-purple to-primary-grad-start rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <div className="h-8 w-8 bg-white rounded-full opacity-80"></div>
            </div>
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-text-strong">
                ₦150,000
              </div>
              <div className="text-sm text-text-muted">per month</div>
            </div>
            <h3 className="text-xl font-bold text-text-strong mb-4">
              Executive Coalition Access
            </h3>
            <p className="text-text-muted leading-relaxed mb-6">
              Join Africa's premier energy infrastructure coalition. Access
              exclusive deal flow, predictive analytics, and direct partnerships
              with continental leaders.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>All Strategic features</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Coalition membership benefits</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Predictive energy sovereignty models</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Exclusive continental deal flow</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Direct partner consultation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="text-center mt-20 py-16 glass-card rounded-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong mb-6">
            Ready to Transform Africa's Energy Future?
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto mb-8">
            Join the coalition of leaders, investors, and innovators who are
            building the infrastructure that will power Africa's next century of
            growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gradient" size="lg" className="px-8">
              Join the Coalition
            </Button>
            <Button variant="secondary" size="lg" className="px-8">
              Schedule a Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Footer placeholder */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">T</span>
                </div>
                <h3 className="text-xl font-bold">TEIC Platform</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Unlocking Africa's untapped energy potential by accelerating the
                development of resilient, future-ready infrastructure that
                positions the continent as a global leader in sustainable
                energy.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Who We Are
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Why TEIC Matters
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    News
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    ESG/Impact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Resources</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Infrastructure Map
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Reports
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    API
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Contact</h4>
              <ul className="space-y-3">
                <li className="text-gray-400">info@teicplatform.com</li>
                <li className="text-gray-400">+234 123 456 7890</li>
                <li className="text-gray-400">Lagos, Nigeria</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>
              &copy; {new Date().getFullYear()} TEIC Platform. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
