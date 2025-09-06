import React from "react";
import Navbar from "./Navbar";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  TrendingUp,
  Shield,
  Zap,
  DollarSign,
  BarChart3,
  Users,
} from "lucide-react";

const WhyTeicMatters = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-white to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-text-strong mb-6 animate-fade-in">
            Why TEIC Matters
          </h1>
          <p className="text-xl text-text-muted max-w-3xl mx-auto leading-relaxed">
            Nigeria's oil, gas, and renewable energy sector represents one of
            the world's most significant investment opportunities. TEIC Platform
            makes it accessible, transparent, and profitable.
          </p>
        </div>
      </section>

      {/* Market Opportunity */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            The Nigerian Oil, Gas & Energy Opportunity
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 glass-card border-0 shadow-soft text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-strong mb-4">
                200M+
              </h3>
              <p className="text-text-muted">
                Population requiring reliable oil, gas & renewable energy access
              </p>
            </Card>

            <Card className="p-8 glass-card border-0 shadow-soft text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-1 to-blue-2 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-strong mb-4">
                $100B+
              </h3>
              <p className="text-text-muted">
                Investment needed in oil, gas & renewable energy infrastructure
              </p>
            </Card>

            <Card className="p-8 glass-card border-0 shadow-soft text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-purple to-primary-grad-start rounded-2xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-strong mb-4">
                15-25%
              </h3>
              <p className="text-text-muted">
                Expected annual returns on oil, gas & renewable energy
                investments
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose TEIC */}
      <section className="py-16 px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            Why Choose TEIC Platform
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    Rigorous Due Diligence
                  </h3>
                  <p className="text-text-muted">
                    Every project undergoes comprehensive technical, financial,
                    and regulatory analysis by our expert team before being
                    offered to investors.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-1 to-blue-2 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    Transparent Reporting
                  </h3>
                  <p className="text-text-muted">
                    Real-time project updates, financial reporting, and
                    performance metrics keep you informed every step of the way.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-accent-purple to-primary-grad-start rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    Technology-Driven
                  </h3>
                  <p className="text-text-muted">
                    Our platform leverages cutting-edge technology to streamline
                    investments, reduce costs, and maximize returns.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80"
                alt="Energy Infrastructure"
                className="rounded-2xl shadow-soft w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Process */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            How TEIC Works
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-bold text-text-strong mb-4">
                Project Sourcing
              </h3>
              <p className="text-text-muted">
                We identify and evaluate high-potential energy infrastructure
                projects across Nigeria through our extensive network.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-1 to-blue-2 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-bold text-text-strong mb-4">
                Due Diligence
              </h3>
              <p className="text-text-muted">
                Our expert team conducts comprehensive technical, financial, and
                regulatory analysis to ensure project viability.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-purple to-primary-grad-start rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-bold text-text-strong mb-4">
                Investment Platform
              </h3>
              <p className="text-text-muted">
                Qualified projects are listed on our platform with detailed
                information, allowing investors to make informed decisions.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="text-xl font-bold text-text-strong mb-4">
                Ongoing Management
              </h3>
              <p className="text-text-muted">
                We provide continuous project monitoring, regular updates, and
                transparent reporting throughout the investment lifecycle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            Success Stories
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8 glass-card border-0 shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80"
                alt="Solar Farm"
                className="w-full h-48 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-bold text-text-strong mb-4">
                Kano Gas-to-Power Project
              </h3>
              <div className="flex items-center space-x-4 mb-4">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Completed
                </span>
                <span className="text-text-muted">50MW Capacity</span>
              </div>
              <p className="text-text-muted mb-4">
                Our flagship gas-to-power project in Kano State now provides
                clean energy to over 100,000 households while delivering 18%
                annual returns to investors.
              </p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary-grad-start">
                    ₦5.2B
                  </div>
                  <p className="text-sm text-text-muted">Total Investment</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">18%</div>
                  <p className="text-sm text-text-muted">Annual Returns</p>
                </div>
              </div>
            </Card>

            <Card className="p-8 glass-card border-0 shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=80"
                alt="Wind Farm"
                className="w-full h-48 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-bold text-text-strong mb-4">
                Lagos Offshore Gas Platform
              </h3>
              <div className="flex items-center space-x-4 mb-4">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  In Progress
                </span>
                <span className="text-text-muted">75MW Capacity</span>
              </div>
              <p className="text-text-muted mb-4">
                This offshore gas platform will be Nigeria's largest commercial
                gas extraction facility, expected to power 150,000 homes upon
                completion in 2025.
              </p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-1">₦12.8B</div>
                  <p className="text-sm text-text-muted">Total Investment</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">22%</div>
                  <p className="text-sm text-text-muted">Projected Returns</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            Our Impact So Far
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-grad-start mb-2">
                ₦50B+
              </div>
              <p className="text-text-muted">Total Investment Facilitated</p>
              <p className="text-xs text-text-muted mt-1">
                Across 25+ projects since 2019
              </p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-blue-1 mb-2">25+</div>
              <p className="text-text-muted">Energy Projects Funded</p>
              <p className="text-xs text-text-muted mt-1">
                Solar, wind, and hydro projects
              </p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-accent-purple mb-2">
                5M+
              </div>
              <p className="text-text-muted">People Impacted</p>
              <p className="text-xs text-text-muted mt-1">
                With reliable energy access
              </p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-primary-grad-end mb-2">
                1,000+
              </div>
              <p className="text-text-muted">Active Investors</p>
              <p className="text-xs text-text-muted mt-1">
                From retail to institutional
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 lg:px-8 bg-gradient-to-r from-primary-grad-start to-primary-grad-end">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Be Part of Nigeria's Oil, Gas & Energy Future
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of investors who are already benefiting from
            Nigeria's oil, gas, and renewable energy transformation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              Start Investing Today
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              View Investment Opportunities
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyTeicMatters;
