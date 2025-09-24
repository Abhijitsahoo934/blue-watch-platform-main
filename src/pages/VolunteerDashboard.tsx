import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/enhanced-card';
import { Button } from '@/components/ui/enhanced-button';
import { Badge } from '@/components/ui/badge-enhanced';
import StatsCard from '@/components/common/StatsCard';
import MapView from '@/components/common/MapView';
import { 
  CheckCircle, 
  XCircle, 
  Eye, 
  Users, 
  Package, 
  Heart,
  Shield,
  HandHeart,
  MessageCircle,
  MapPin,
  Clock,
  AlertTriangle,
  MessageSquare
} from 'lucide-react';
import SocialMediaAnalytics from '@/components/social/SocialMediaAnalytics';
import { mockHazardReports, mockHelpRequests, mockResources, mockMapMarkers } from '@/data/mockData';

const VolunteerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'verify' | 'coordinate' | 'resources' | 'social' | 'community'>('verify');

  const pendingReports = mockHazardReports.filter(r => r.status === 'pending');
  const openRequests = mockHelpRequests.filter(r => r.status === 'open');
  const availableResources = mockResources.filter(r => r.availability === 'available');

  const handleReportAction = (reportId: string, action: 'verify' | 'reject') => {
    console.log(`Report ${reportId} ${action}ed by volunteer`);
  };

  const handleRequestAssign = (requestId: string) => {
    console.log(`Help request ${requestId} assigned to volunteer`);
  };

  const tabContent = {
    verify: (
      <div className="space-y-6">
        <Card variant="wave">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              Report Verification Queue
            </CardTitle>
            <CardDescription>
              Verify and validate citizen-reported ocean hazards
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingReports.map((report) => (
                <div key={report.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge 
                          variant={report.severity === 'high' ? 'danger' : report.severity === 'medium' ? 'warning' : 'success'}
                          size="sm"
                        >
                          {report.severity}
                        </Badge>
                        <Badge variant="pending" size="sm">
                          Needs Verification
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {report.user.credibilityScore}% credibility
                        </span>
                      </div>
                      <h3 className="font-semibold mb-1">{report.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{report.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>📍 {report.location.address}</span>
                        <span>👤 {report.user.name}</span>
                        <span>⏰ {report.createdAt.toLocaleString()}</span>
                        <span>👥 {report.affectedPeople} affected</span>
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="success" 
                        size="sm"
                        onClick={() => handleReportAction(report.id, 'verify')}
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="danger" 
                        size="sm"
                        onClick={() => handleReportAction(report.id, 'reject')}
                      >
                        <XCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    ),

    coordinate: (
      <div className="space-y-6">
        <Card variant="ocean">
          <CardHeader>
            <CardTitle className="flex items-center">
              <HandHeart className="h-5 w-5 mr-2" />
              Help Request Coordination
            </CardTitle>
            <CardDescription>
              Coordinate assistance for community help requests
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {openRequests.map((request) => (
                <div key={request.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge 
                          variant={request.urgency === 'high' ? 'danger' : request.urgency === 'medium' ? 'warning' : 'info'}
                          size="sm"
                        >
                          {request.urgency} urgency
                        </Badge>
                        <Badge variant="info" size="sm" className="capitalize">
                          {request.type}
                        </Badge>
                      </div>
                      <h3 className="font-semibold mb-1">{request.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{request.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>📍 {request.location.address}</span>
                        <span>👤 {request.user.name}</span>
                        <span>👥 {request.peopleAffected} people</span>
                        <span>⏰ {request.createdAt.toLocaleString()}</span>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm font-medium">Resources needed:</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {request.resourcesNeeded.map((resource, idx) => (
                            <Badge key={idx} variant="outline" size="sm">
                              {resource}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <Button variant="outline" size="sm">
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="wave" 
                        size="sm"
                        onClick={() => handleRequestAssign(request.id)}
                      >
                        Assist
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    ),

    resources: (
      <div className="space-y-6">
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Package className="h-5 w-5 mr-2" />
              Resource Management
            </CardTitle>
            <CardDescription>
              Manage and coordinate available disaster response resources
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableResources.map((resource) => (
                <div key={resource.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold">{resource.title}</h4>
                      <p className="text-sm text-muted-foreground">{resource.description}</p>
                    </div>
                    <Badge variant="success" size="sm">
                      Available
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Type:</span>
                      <span className="capitalize">{resource.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Quantity:</span>
                      <span>{resource.quantity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Provider:</span>
                      <span>{resource.provider.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Location:</span>
                      <span>{resource.location.address}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button variant="outline" size="sm" className="flex-1">
                      Contact Provider
                    </Button>
                    <Button variant="wave" size="sm" className="flex-1">
                      Allocate Resource
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    ),

    social: (
      <div className="space-y-6">
        <SocialMediaAnalytics userRole="volunteer" />
      </div>
    ),

    community: (
      <div className="space-y-6">
        <Card variant="depth">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Heart className="h-5 w-5 mr-2" />
              Community Engagement
            </CardTitle>
            <CardDescription>
              Build community resilience and disaster preparedness
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <Heart className="h-16 w-16 text-primary mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-semibold mb-2">Community Programs</h3>
              <p className="text-muted-foreground mb-4">
                Disaster preparedness training, community drills, and awareness campaigns
              </p>
              <Button variant="depth">
                Launch Community Program
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    ),
  };

  return (
    <div className="min-h-screen bg-gradient-surface p-4">
      <div className="container mx-auto space-y-6">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatsCard
            title="Reports Verified"
            value={mockHazardReports.filter(r => r.verifiedBy === 'user3').length}
            description="This month"
            icon={CheckCircle}
            variant="wave"
            trend="up"
            trendValue="8%"
          />
          <StatsCard
            title="Help Requests Assisted"
            value={mockHelpRequests.filter(r => r.assignedTo === 'user3').length}
            description="Active assistance"
            icon={HandHeart}
            variant="ocean"
          />
          <StatsCard
            title="Resources Coordinated"
            value={availableResources.length}
            description="Available resources"
            icon={Package}
            variant="glass"
          />
          <StatsCard
            title="Community Impact"
            value="92%"
            description="Volunteer rating"
            icon={Heart}
            variant="depth"
            trend="up"
            trendValue="4%"
          />
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 bg-background/80 p-2 rounded-lg backdrop-blur-sm">
          {[
            { key: 'verify', label: 'Verify Reports', icon: Shield },
            { key: 'coordinate', label: 'Coordinate Help', icon: HandHeart },
            { key: 'resources', label: 'Manage Resources', icon: Package },
            { key: 'social', label: 'Social Feed', icon: MessageSquare },
            { key: 'community', label: 'Community', icon: Heart },
          ].map((tab) => (
            <Button
              key={tab.key}
              variant={activeTab === tab.key ? 'wave' : 'ghost'}
              className="flex-1"
              onClick={() => setActiveTab(tab.key as any)}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Content */}
          <div className="lg:col-span-2">
            {tabContent[activeTab]}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Live Activity Map */}
            <Card variant="glass">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Live Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <MapView
                  markers={mockMapMarkers}
                  center={{ lat: 13.0827, lng: 80.2707 }}
                  className="h-64"
                />
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card variant="glass">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-2 bg-success/10 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Report verified</p>
                      <p className="text-xs text-muted-foreground">Marina Beach high waves</p>
                    </div>
                    <span className="text-xs text-muted-foreground">2m ago</span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 bg-primary/10 rounded-lg">
                    <HandHeart className="h-4 w-4 text-primary" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Help request assigned</p>
                      <p className="text-xs text-muted-foreground">Evacuation assistance</p>
                    </div>
                    <span className="text-xs text-muted-foreground">15m ago</span>
                  </div>
                  <div className="flex items-center space-x-3 p-2 bg-accent/10 rounded-lg">
                    <Package className="h-4 w-4 text-accent" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Resource allocated</p>
                      <p className="text-xs text-muted-foreground">5 rescue boats deployed</p>
                    </div>
                    <span className="text-xs text-muted-foreground">1h ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Volunteer Recognition */}
            <Card variant="ocean">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="h-5 w-5 mr-2" />
                  Volunteer Recognition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">★ 4.8</div>
                  <p className="text-sm text-muted-foreground">Community Rating</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Response Time</span>
                      <Badge variant="success" size="sm">Fast</Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Accuracy Rate</span>
                      <Badge variant="success" size="sm">98%</Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Dedication Level</span>
                      <Badge variant="success" size="sm">High</Badge>
                    </div>
                  </div>
                  <Button variant="wave" className="w-full mt-4">
                    View Achievements
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;