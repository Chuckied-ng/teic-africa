import React from "react";
import Navbar from "./Navbar";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Users, Target, Award, Globe } from "lucide-react";

const WhoWeAre = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-white to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-text-strong mb-6 animate-fade-in">
            Who We Are
          </h1>
          <p className="text-xl text-text-muted max-w-3xl mx-auto leading-relaxed">
            TEIC Platform is Nigeria's premier oil, gas, and renewable energy
            infrastructure investment platform, connecting investors with
            transformative energy projects across the continent.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8 glass-card border-0 shadow-soft">
              <Target className="w-12 h-12 text-primary-grad-start mb-6" />
              <h3 className="text-2xl font-bold text-text-strong mb-4">
                Our Mission
              </h3>
              <p className="text-text-muted leading-relaxed">
                To democratize access to oil, gas, and renewable energy
                infrastructure investments in Nigeria and across Africa,
                enabling sustainable economic growth while delivering
                exceptional returns to our investors.
              </p>
            </Card>

            <Card className="p-8 glass-card border-0 shadow-soft">
              <Globe className="w-12 h-12 text-blue-1 mb-6" />
              <h3 className="text-2xl font-bold text-text-strong mb-4">
                Our Vision
              </h3>
              <p className="text-text-muted leading-relaxed">
                To become Africa's leading oil, gas, and renewable energy
                infrastructure investment platform, powering the continent's
                energy transition and economic transformation.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-text-strong mb-4">
                Excellence
              </h3>
              <p className="text-text-muted">
                We maintain the highest standards in everything we do, from
                project selection to investor relations. Our rigorous due
                diligence process ensures only the most viable projects reach
                our platform.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-1 to-blue-2 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-text-strong mb-4">
                Transparency
              </h3>
              <p className="text-text-muted">
                We believe in open communication and provide clear, honest
                information about all investment opportunities. Real-time
                reporting and regular updates keep our investors fully informed.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-purple to-primary-grad-start rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-text-strong mb-4">
                Impact
              </h3>
              <p className="text-text-muted">
                Every investment we facilitate contributes to Nigeria's energy
                security and economic development. We measure success not just
                in returns, but in communities empowered.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            Our Journey
          </h2>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-grad-start to-primary-grad-end"></div>

            <div className="space-y-12">
              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    2019
                  </h3>
                  <p className="text-text-muted">
                    Founded with a vision to democratize energy infrastructure
                    investments in Nigeria
                  </p>
                </div>
                <div className="w-8 h-8 bg-primary-grad-start rounded-full flex items-center justify-center relative z-10">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
                <div className="w-1/2 pl-8"></div>
              </div>

              <div className="flex items-center">
                <div className="w-1/2 pr-8"></div>
                <div className="w-8 h-8 bg-blue-1 rounded-full flex items-center justify-center relative z-10">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
                <div className="w-1/2 pl-8">
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    2020
                  </h3>
                  <p className="text-text-muted">
                    Launched our first solar energy project, raising ₦2.5B from
                    500+ investors
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    2022
                  </h3>
                  <p className="text-text-muted">
                    Expanded to wind and hydroelectric projects, reaching ₦25B
                    in total investments
                  </p>
                </div>
                <div className="w-8 h-8 bg-accent-purple rounded-full flex items-center justify-center relative z-10">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
                <div className="w-1/2 pl-8"></div>
              </div>

              <div className="flex items-center">
                <div className="w-1/2 pr-8"></div>
                <div className="w-8 h-8 bg-primary-grad-end rounded-full flex items-center justify-center relative z-10">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
                <div className="w-1/2 pl-8">
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    2024
                  </h3>
                  <p className="text-text-muted">
                    Achieved ₦50B+ in facilitated investments with 1,000+ active
                    investors across 25+ projects
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong mb-6">
            Ready to Join Our Mission?
          </h2>
          <p className="text-xl text-text-muted mb-8">
            Become part of Nigeria's energy transformation story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gradient" size="lg">
              Start Investing
            </Button>
            <Button variant="secondary" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhoWeAre;
