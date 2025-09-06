import React from "react";
import Navbar from "./Navbar";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Leaf,
  Users,
  Target,
  Award,
  TreePine,
  Lightbulb,
  Heart,
  Globe,
} from "lucide-react";

const EsgImpact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-white to-green-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-text-strong mb-6 animate-fade-in">
            ESG & Impact
          </h1>
          <p className="text-xl text-text-muted max-w-3xl mx-auto leading-relaxed">
            At TEIC Platform, we believe that profitable oil, gas, and renewable
            energy investments and positive impact go hand in hand. Our
            commitment to Environmental, Social, and Governance excellence
            drives everything we do in the energy sector.
          </p>
        </div>
      </section>

      {/* ESG Framework */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            Our ESG Framework
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Environmental */}
            <Card className="p-8 glass-card border-0 shadow-soft">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-strong mb-4 text-center">
                Environmental
              </h3>
              <ul className="space-y-3 text-text-muted">
                <li className="flex items-center space-x-2">
                  <TreePine className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>Clean energy transition & gas flaring reduction</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>Oil & gas efficiency optimization</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>Carbon footprint reduction</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>Environmental compliance</span>
                </li>
              </ul>
            </Card>

            {/* Social */}
            <Card className="p-8 glass-card border-0 shadow-soft">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-1 to-blue-2 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-strong mb-4 text-center">
                Social
              </h3>
              <ul className="space-y-3 text-text-muted">
                <li className="flex items-center space-x-2">
                  <Heart className="w-4 h-4 text-blue-1 flex-shrink-0" />
                  <span>Community development</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-blue-1 flex-shrink-0" />
                  <span>Local job creation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-blue-1 flex-shrink-0" />
                  <span>Energy access expansion</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-blue-1 flex-shrink-0" />
                  <span>Skills development programs</span>
                </li>
              </ul>
            </Card>

            {/* Governance */}
            <Card className="p-8 glass-card border-0 shadow-soft">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-text-strong mb-4 text-center">
                Governance
              </h3>
              <ul className="space-y-3 text-text-muted">
                <li className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-primary-grad-start flex-shrink-0" />
                  <span>Transparent reporting</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Target className="w-4 h-4 text-primary-grad-start flex-shrink-0" />
                  <span>Ethical business practices</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-primary-grad-start flex-shrink-0" />
                  <span>Stakeholder engagement</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-primary-grad-start flex-shrink-0" />
                  <span>Regulatory compliance</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-16 px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            Measurable Impact
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TreePine className="w-10 h-10 text-white" />
              </div>
              <div className="text-3xl font-bold text-text-strong mb-2">
                2.5M
              </div>
              <p className="text-text-muted">Tons CO₂ Reduced</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-1 to-blue-2 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-white" />
              </div>
              <div className="text-3xl font-bold text-text-strong mb-2">
                15,000+
              </div>
              <p className="text-text-muted">Jobs Created</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-10 h-10 text-white" />
              </div>
              <div className="text-3xl font-bold text-text-strong mb-2">
                5M+
              </div>
              <p className="text-text-muted">People with Energy Access</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-accent-purple to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <div className="text-3xl font-bold text-text-strong mb-2">
                200+
              </div>
              <p className="text-text-muted">Communities Impacted</p>
            </div>
          </div>
        </div>
      </section>

      {/* ESG Certifications */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            ESG Certifications & Partnerships
          </h2>

          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <Card className="p-6 glass-card border-0 shadow-soft text-center">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-text-strong mb-2">
                UN Global Compact
              </h3>
              <p className="text-text-muted text-sm">
                Signatory committed to sustainable business practices
              </p>
            </Card>

            <Card className="p-6 glass-card border-0 shadow-soft text-center">
              <div className="w-16 h-16 bg-blue-1 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-text-strong mb-2">
                IFC Standards
              </h3>
              <p className="text-text-muted text-sm">
                Compliant with International Finance Corporation ESG guidelines
              </p>
            </Card>

            <Card className="p-6 glass-card border-0 shadow-soft text-center">
              <div className="w-16 h-16 bg-primary-grad-start rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-text-strong mb-2">
                SDG Alignment
              </h3>
              <p className="text-text-muted text-sm">
                Projects aligned with UN Sustainable Development Goals
              </p>
            </Card>

            <Card className="p-6 glass-card border-0 shadow-soft text-center">
              <div className="w-16 h-16 bg-accent-purple rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-text-strong mb-2">
                Green Bond Principles
              </h3>
              <p className="text-text-muted text-sm">
                Adherence to ICMA Green Bond Principles for financing
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Impact Stories */}
      <section className="py-16 px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            Community Impact Stories
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8 glass-card border-0 shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80"
                alt="Rural Community"
                className="w-full h-48 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-bold text-text-strong mb-4">
                Empowering Rural Communities
              </h3>
              <p className="text-text-muted mb-4">
                Our gas-to-power and renewable energy projects in Kaduna State
                have brought electricity to 15 rural communities for the first
                time, enabling local businesses to thrive and children to study
                after dark.
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-green-600">15</div>
                  <p className="text-xs text-text-muted">Communities</p>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-blue-1">8,500</div>
                  <p className="text-xs text-text-muted">People Served</p>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-primary-grad-start">
                    120
                  </div>
                  <p className="text-xs text-text-muted">New Businesses</p>
                </div>
              </div>
            </Card>

            <Card className="p-8 glass-card border-0 shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80"
                alt="Healthcare Facility"
                className="w-full h-48 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-bold text-text-strong mb-4">
                Healthcare Infrastructure
              </h3>
              <p className="text-text-muted mb-4">
                Reliable power supply to 25 healthcare facilities across Nigeria
                has improved medical services, enabling 24/7 operations and
                better patient outcomes.
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-green-600">25</div>
                  <p className="text-xs text-text-muted">Health Centers</p>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-blue-1">500K</div>
                  <p className="text-xs text-text-muted">Patients Served</p>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-primary-grad-start">
                    24/7
                  </div>
                  <p className="text-xs text-text-muted">Operations</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Sustainability Goals */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-strong text-center mb-12">
            Our 2030 Sustainability Goals
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    Carbon Neutral Portfolio
                  </h3>
                  <p className="text-text-muted">
                    Achieve net-zero carbon emissions across all funded energy
                    projects by 2030. Currently at 65% renewable energy mix.
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: "65%" }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-1 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    Energy Access for All
                  </h3>
                  <p className="text-text-muted">
                    Provide reliable energy access to 10 million Nigerians
                    through our investments. Currently serving 5.2 million
                    people.
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-blue-1 h-2 rounded-full"
                      style={{ width: "52%" }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary-grad-start rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    Economic Empowerment
                  </h3>
                  <p className="text-text-muted">
                    Create 50,000 direct and indirect jobs in the energy sector.
                    Currently at 15,000 jobs created.
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-primary-grad-start h-2 rounded-full"
                      style={{ width: "30%" }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-accent-purple rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-strong mb-2">
                    Gender Equality
                  </h3>
                  <p className="text-text-muted">
                    Achieve 40% women participation in energy sector jobs
                    created through our projects. Currently at 28%.
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-accent-purple h-2 rounded-full"
                      style={{ width: "28%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80"
                alt="Sustainable Energy"
                className="rounded-2xl shadow-soft w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 lg:px-8 bg-gradient-to-r from-green-500 to-emerald-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Invest in a Sustainable Future
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join us in building a cleaner, more equitable energy future for
            Nigeria and Africa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              View ESG Projects
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Download Impact Report
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EsgImpact;
