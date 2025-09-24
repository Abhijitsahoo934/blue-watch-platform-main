import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/enhanced-card';
import { Button } from '@/components/ui/enhanced-button';
import { Badge } from '@/components/ui/badge-enhanced';
import StatsCard from '@/components/common/StatsCard';
import { 
  Users, 
  Shield, 
  Settings, 
  Crown, 
  Waves, 
  AlertTriangle, 
  Clock, 
  TrendingUp,
  Globe,
  Smartphone,
  Brain,
  Share2
} from 'lucide-react';
import heroImage from '@/assets/hero-ocean.jpg';
import blueSentinelLogo from '@/assets/blue-sentinel-logo.png';
import govtLogos from '@/assets/govt-logos.png';
import { mockAnalyticsData } from '@/data/mockData';

interface LandingProps {
  onRoleSelect: (role: string) => void;
}

const Landing: React.FC<LandingProps> = ({ onRoleSelect }) => {
  const roleCards = [
    {
      role: 'citizen',
      title: 'Coastal Citizen',
      description: 'Report ocean hazards, request help, and stay informed about coastal safety.',
      icon: Users,
      features: ['Report Hazards', 'Request Help', 'Receive Alerts', 'View Safety Info'],
      color: 'info',
      buttonVariant: 'ocean' as const,
    },
    {
      role: 'volunteer',
      title: 'Community Volunteer',
      description: 'Verify reports, coordinate resources, and assist in disaster response.',
      icon: Shield,
      features: ['Verify Reports', 'Coordinate Aid', 'Manage Resources', 'Support Communities'],
      color: 'success',
      buttonVariant: 'wave' as const,
    },
    {
      role: 'authority',
      title: 'Disaster Authority',
      description: 'Access analytics dashboard, manage alerts, and coordinate emergency response.',
      icon: Settings,
      features: ['Analytics Dashboard', 'Send Alerts', 'Resource Management', 'Response Coordination'],
      color: 'warning',
      buttonVariant: 'depth' as const,
    },
    {
      role: 'admin',
      title: 'System Administrator',
      description: 'Full platform control, user management, and system configuration.',
      icon: Crown,
      features: ['User Management', 'System Config', 'Security Settings', 'Platform Analytics'],
      color: 'danger',
      buttonVariant: 'hero' as const,
    },
  ];

  const features = [
    {
      icon: Waves,
      title: 'Real-time Hazard Monitoring',
      description: 'AI-powered detection and analysis of ocean hazards across India\'s 7,500+ km coastline.',
    },
    {
      icon: Brain,
      title: 'Social Media Intelligence',
      description: 'Advanced sentiment analysis and misinformation detection from social platforms.',
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Optimized for smartphones with offline capabilities for remote coastal areas.',
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Available in 8+ Indian languages with voice input and cultural context.',
    },
    {
      icon: Share2,
      title: 'Complete Disaster Ecosystem',
      description: 'Beyond reporting - includes help requests, resource sharing, and donations.',
    },
    {
      icon: AlertTriangle,
      title: 'Emergency Response System',
      description: 'Instant alert broadcasting and coordinated emergency response management.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-surface">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-ocean/80"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="flex items-center justify-center mb-8">
            <img 
              src={blueSentinelLogo} 
              alt="Blue Sentinel" 
              className="h-20 w-20 mr-4 float-animation"
            />
            <div>
              <h1 className="text-6xl font-bold mb-2">Blue Sentinel</h1>
              <p className="text-xl opacity-90">AI-Powered Ocean Hazard Intelligence Platform</p>
            </div>
          </div>
          
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Protecting India's 250+ million coastal residents through real-time crowdsourced reporting, 
            AI analytics, and coordinated emergency response.
          </p>

          {/* Live Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <StatsCard
              title="Active Reports"
              value={mockAnalyticsData.activeReports}
              icon={AlertTriangle}
              variant="glass"
              className="border-white/20 text-white"
            />
            <StatsCard
              title="Lives Protected"
              value={mockAnalyticsData.affectedPeople.toLocaleString()}
              icon={Shield}
              variant="glass"
              className="border-white/20 text-white"
            />
            <StatsCard
              title="Response Time"
              value={`${mockAnalyticsData.responseTime} min`}
              description="Average emergency response"
              icon={Clock}
              variant="glass"
              className="border-white/20 text-white"
            />
          </div>

          <Button variant="hero" size="xl" className="animate-pulse">
            Get Started →
          </Button>
        </div>

        {/* Wave Animation */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg
            className="relative block w-full h-24"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              fill="rgba(255,255,255,0.1)"
              className="wave-animation"
            ></path>
          </svg>
        </div>
      </section>

      {/* Government Branding */}
      <section className="py-8 bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground mb-4">Proudly serving under</p>
          <img 
            src={govtLogos} 
            alt="Government of India - INCOIS - Ministry of Earth Sciences" 
            className="h-16 mx-auto opacity-80"
          />
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-ocean bg-clip-text text-transparent">
            Choose Your Role
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Blue Sentinel serves different stakeholders in the ocean disaster management ecosystem. 
            Select your role to access tailored features and interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {roleCards.map((card) => (
            <Card 
              key={card.role}
              variant="interactive"
              className="h-full"
            >
              <CardHeader className="text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-ocean flex items-center justify-center`}>
                  <card.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">{card.title}</CardTitle>
                <CardDescription className="text-center">
                  {card.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-2 flex-1 mb-6">
                  {card.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={card.buttonVariant}
                  className="w-full"
                  onClick={() => onRoleSelect(card.role)}
                >
                  Enter as {card.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-20 bg-gradient-wave/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="ocean" size="lg" className="mb-4">
              Platform Capabilities
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              Comprehensive Ocean Disaster Management
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Blue Sentinel combines cutting-edge AI, crowdsourced intelligence, and government-grade 
              infrastructure to create India's most advanced ocean hazard management platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} variant="ocean" className="h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-depth bg-clip-text text-transparent">
              Measurable Impact
            </h2>
            <p className="text-xl text-muted-foreground">
              Real-world results from Blue Sentinel's AI-powered disaster management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StatsCard
              title="Total Reports Processed"
              value={mockAnalyticsData.totalReports.toLocaleString()}
              description="Crowdsourced hazard reports"
              trend="up"
              trendValue="12% this month"
              variant="ocean"
              icon={TrendingUp}
            />
            <StatsCard
              title="Verification Accuracy"
              value="95%"
              description="AI + Blockchain verification"
              trend="up"
              trendValue="5% improvement"
              variant="wave"
              icon={Shield}
            />
            <StatsCard
              title="Response Time Reduction"
              value="60%"
              description="From 120min to 30min avg"
              trend="up"
              trendValue="Best in class"
              variant="depth"
              icon={Clock}
            />
            <StatsCard
              title="Social Media Insights"
              value={mockAnalyticsData.socialMediaMentions.toLocaleString()}
              description="Real-time sentiment analysis"
              trend="up"
              trendValue="Real-time"
              variant="glass"
              icon={Brain}
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-ocean">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform Ocean Disaster Management?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Join the Blue Sentinel platform and be part of India's most advanced 
            ocean hazard intelligence network.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="glass" 
              size="xl" 
              onClick={() => onRoleSelect('citizen')}
            >
              Start Reporting Hazards
            </Button>
            <Button 
              variant="glass" 
              size="xl"
              onClick={() => onRoleSelect('authority')}
            >
              Access Authority Dashboard
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <img 
              src={blueSentinelLogo} 
              alt="Blue Sentinel" 
              className="h-8 w-8 mr-2"
            />
            <span className="text-lg font-semibold">Blue Sentinel</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Integrated Platform for Crowdsourced Ocean Hazard Reporting and Social Media Analytics
          </p>
          <p className="text-xs text-muted-foreground">
            © 2024 Blue Sentinel. Developed for Smart India Hackathon 2025. 
            Indian National Centre for Ocean Information Services (INCOIS), Ministry of Earth Sciences.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;