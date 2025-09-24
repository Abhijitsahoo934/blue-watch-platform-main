import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/enhanced-card';
import { Button } from '@/components/ui/enhanced-button';
import { Badge } from '@/components/ui/badge-enhanced';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import StatsCard from '@/components/common/StatsCard';
import MapView from '@/components/common/MapView';
import { 
  AlertTriangle, 
  Camera, 
  MapPin, 
  Send, 
  Clock, 
  CheckCircle,
  HelpCircle,
  Package,
  Heart,
  Mic,
  Navigation,
  Phone,
  Shield,
  MessageSquare
} from 'lucide-react';
import SocialMediaAnalytics from '@/components/social/SocialMediaAnalytics';
import { mockHazardReports, mockMapMarkers, mockHelpRequests, mockResources } from '@/data/mockData';
import { HazardType, SeverityLevel, HelpRequestType } from '@/types';

const CitizenDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'report' | 'help' | 'status' | 'alerts' | 'social'>('report');
  const [reportForm, setReportForm] = useState({
    type: '' as HazardType,
    title: '',
    description: '',
    severity: '' as SeverityLevel,
    location: '',
    media: [] as File[],
  });
  const [helpForm, setHelpForm] = useState({
    type: '' as HelpRequestType,
    title: '',
    description: '',
    urgency: '' as SeverityLevel,
    peopleAffected: 1,
  });

  const hazardTypes = [
    { value: 'tsunami', label: '🌊 Tsunami Warning', color: 'danger' },
    { value: 'storm_surge', label: '🌀 Storm Surge', color: 'warning' },
    { value: 'high_waves', label: '〰️ High Waves', color: 'warning' },
    { value: 'coastal_flooding', label: '🌊 Coastal Flooding', color: 'info' },
    { value: 'oil_spill', label: '🛢️ Oil Spill', color: 'danger' },
    { value: 'cyclone', label: '🌪️ Cyclone', color: 'danger' },
    { value: 'erosion', label: '🏔️ Coastal Erosion', color: 'warning' },
    { value: 'other', label: '❓ Other Hazard', color: 'default' },
  ];

  const helpTypes = [
    { value: 'food', label: '🍽️ Food & Water' },
    { value: 'shelter', label: '🏠 Shelter' },
    { value: 'medical', label: '🏥 Medical Aid' },
    { value: 'evacuation', label: '🚁 Evacuation' },
    { value: 'livestock', label: '🐄 Livestock Support' },
    { value: 'transport', label: '🚗 Transportation' },
  ];

  const userReports = mockHazardReports.slice(0, 3);
  const nearbyAlerts = mockHazardReports.filter(r => r.status === 'verified').slice(0, 2);

  const handleReportSubmit = () => {
    // Simulate report submission
    console.log('Report submitted:', reportForm);
    // Reset form and show success
    setReportForm({
      type: '' as HazardType,
      title: '',
      description: '',
      severity: '' as SeverityLevel,
      location: '',
      media: [],
    });
  };

  const handleHelpSubmit = () => {
    console.log('Help request submitted:', helpForm);
    setHelpForm({
      type: '' as HelpRequestType,
      title: '',
      description: '',
      urgency: '' as SeverityLevel,
      peopleAffected: 1,
    });
  };

  const handleLocationCapture = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setReportForm(prev => ({
          ...prev,
          location: `${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`
        }));
      });
    }
  };

  const tabContent = {
    report: (
      <div className="space-y-6">
        <Card variant="ocean">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Report Ocean Hazard
            </CardTitle>
            <CardDescription>
              Help protect your community by reporting ocean hazards in real-time
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Hazard Type Selection */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {hazardTypes.map((type) => (
                <Button
                  key={type.value}
                  variant={reportForm.type === type.value ? 'ocean' : 'outline'}
                  className="h-auto p-3 text-left"
                  onClick={() => setReportForm(prev => ({ ...prev, type: type.value as HazardType }))}
                >
                  <div className="text-center">
                    <div className="text-lg mb-1">{type.label.split(' ')[0]}</div>
                    <div className="text-xs">{type.label.split(' ').slice(1).join(' ')}</div>
                  </div>
                </Button>
              ))}
            </div>

            {/* Report Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Report Title</label>
                <Input
                  placeholder="Brief description of the hazard"
                  value={reportForm.title}
                  onChange={(e) => setReportForm(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Severity Level</label>
                <Select value={reportForm.severity} onValueChange={(value) => setReportForm(prev => ({ ...prev, severity: value as SeverityLevel }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">🟢 Low - Minor concern</SelectItem>
                    <SelectItem value="medium">🟡 Medium - Moderate risk</SelectItem>
                    <SelectItem value="high">🟠 High - Significant risk</SelectItem>
                    <SelectItem value="critical">🔴 Critical - Immediate danger</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Detailed Description</label>
              <Textarea
                placeholder="Provide detailed information about what you observed, including time, conditions, and any immediate dangers..."
                rows={4}
                value={reportForm.description}
                onChange={(e) => setReportForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>

            {/* Location and Media */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Location</label>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Auto-captured location"
                    value={reportForm.location}
                    onChange={(e) => setReportForm(prev => ({ ...prev, location: e.target.value }))}
                  />
                  <Button variant="outline" size="icon" onClick={handleLocationCapture}>
                    <Navigation className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Add Media</label>
                <div className="flex space-x-2">
                  <Button variant="outline" className="flex-1">
                    <Camera className="h-4 w-4 mr-2" />
                    Photo/Video
                  </Button>
                  <Button variant="outline" size="icon">
                    <Mic className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button variant="ocean" onClick={handleReportSubmit} className="flex-1">
                <Send className="h-4 w-4 mr-2" />
                Submit Report
              </Button>
              <Button variant="outline">
                Save Draft
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    ),

    help: (
      <div className="space-y-6">
        <Card variant="wave">
          <CardHeader>
            <CardTitle className="flex items-center">
              <HelpCircle className="h-5 w-5 mr-2" />
              Request Help
            </CardTitle>
            <CardDescription>
              Submit a help request for yourself or your community
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Help Type Selection */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {helpTypes.map((type) => (
                <Button
                  key={type.value}
                  variant={helpForm.type === type.value ? 'wave' : 'outline'}
                  className="h-auto p-3"
                  onClick={() => setHelpForm(prev => ({ ...prev, type: type.value as HelpRequestType }))}
                >
                  <div className="text-center">
                    <div className="text-lg mb-1">{type.label.split(' ')[0]}</div>
                    <div className="text-xs">{type.label.split(' ').slice(1).join(' ')}</div>
                  </div>
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Request Title</label>
                <Input
                  placeholder="What help do you need?"
                  value={helpForm.title}
                  onChange={(e) => setHelpForm(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Urgency Level</label>
                <Select value={helpForm.urgency} onValueChange={(value) => setHelpForm(prev => ({ ...prev, urgency: value as SeverityLevel }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select urgency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">🟢 Low - Not urgent</SelectItem>
                    <SelectItem value="medium">🟡 Medium - Needed soon</SelectItem>
                    <SelectItem value="high">🟠 High - Urgent</SelectItem>
                    <SelectItem value="critical">🔴 Critical - Life threatening</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Detailed Description</label>
              <Textarea
                placeholder="Describe your situation and what specific help you need..."
                rows={4}
                value={helpForm.description}
                onChange={(e) => setHelpForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Number of People Affected</label>
              <Input
                type="number"
                min="1"
                value={helpForm.peopleAffected}
                onChange={(e) => setHelpForm(prev => ({ ...prev, peopleAffected: parseInt(e.target.value) || 1 }))}
              />
            </div>

            <Button variant="wave" onClick={handleHelpSubmit} className="w-full">
              <Send className="h-4 w-4 mr-2" />
              Submit Help Request
            </Button>
          </CardContent>
        </Card>
      </div>
    ),

    status: (
      <div className="space-y-6">
        {/* User's Reports */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle>My Reports</CardTitle>
            <CardDescription>Track the status of your submitted reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">{report.title}</h4>
                    <p className="text-sm text-muted-foreground">{report.location.address}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Reported {report.createdAt.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={report.status === 'verified' ? 'verified' : 'pending'}>
                      {report.status}
                    </Badge>
                    <Badge variant={report.severity === 'high' ? 'danger' : 'warning'} size="sm">
                      {report.severity}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Help Requests */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle>My Help Requests</CardTitle>
            <CardDescription>Status of your submitted help requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockHelpRequests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">{request.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {request.peopleAffected} people affected
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Submitted {request.createdAt.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={request.status === 'in_progress' ? 'warning' : 'info'}>
                      {request.status}
                    </Badge>
                    <Badge variant={request.urgency === 'high' ? 'danger' : 'warning'} size="sm">
                      {request.urgency}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    ),

    alerts: (
      <div className="space-y-6">
        {/* Active Alerts */}
        <Card variant="status" status="warning">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Active Alerts in Your Area
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {nearbyAlerts.map((alert) => (
                <div key={alert.id} className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-warning-foreground">{alert.title}</h4>
                      <p className="text-sm mt-1">{alert.description}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        📍 {alert.location.address} • {alert.createdAt.toLocaleTimeString()}
                      </p>
                    </div>
                    <Badge variant="warning" size="sm">
                      {alert.severity}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contacts */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Phone className="h-5 w-5 mr-2" />
              Emergency Contacts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-danger/10 border border-danger/20 rounded-lg">
                  <div>
                    <p className="font-medium">Emergency Services</p>
                    <p className="text-sm text-muted-foreground">Police, Fire, Ambulance</p>
                  </div>
                  <Button variant="danger" size="sm">
                    📞 112
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <div>
                    <p className="font-medium">Disaster Helpline</p>
                    <p className="text-sm text-muted-foreground">NDRF Control Room</p>
                  </div>
                  <Button variant="ocean" size="sm">
                    📞 1078
                  </Button>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-accent/10 border border-accent/20 rounded-lg">
                  <div>
                    <p className="font-medium">Coast Guard</p>
                    <p className="text-sm text-muted-foreground">Marine Emergency</p>
                  </div>
                  <Button variant="wave" size="sm">
                    📞 1554
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-success/10 border border-success/20 rounded-lg">
                  <div>
                    <p className="font-medium">Local Authority</p>
                    <p className="text-sm text-muted-foreground">District Collector</p>
                  </div>
                  <Button variant="success" size="sm">
                    📞 Call
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    ),

    social: (
      <div className="space-y-6">
        <SocialMediaAnalytics userRole="citizen" />
      </div>
    ),
  };

  return (
    <div className="min-h-screen bg-gradient-surface p-4">
      <div className="container mx-auto space-y-6">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatsCard
            title="My Reports"
            value={userReports.length}
            description="Total submitted"
            icon={AlertTriangle}
            variant="ocean"
          />
          <StatsCard
            title="Verified Reports"
            value={userReports.filter(r => r.status === 'verified').length}
            description="Successfully verified"
            icon={CheckCircle}
            variant="wave"
          />
          <StatsCard
            title="Help Requests"
            value={mockHelpRequests.length}
            description="Assistance requests"
            icon={HelpCircle}
            variant="depth"
          />
          <StatsCard
            title="Community Score"
            value="85"
            description="Credibility rating"
            icon={Shield}
            variant="glass"
          />
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 bg-background/80 p-2 rounded-lg backdrop-blur-sm">
          {[
            { key: 'report', label: 'Report Hazard', icon: AlertTriangle },
            { key: 'help', label: 'Request Help', icon: HelpCircle },
            { key: 'status', label: 'My Status', icon: Clock },
            { key: 'alerts', label: 'Alerts', icon: Shield },
          ].map((tab) => (
            <Button
              key={tab.key}
              variant={activeTab === tab.key ? 'ocean' : 'ghost'}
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
            {/* Map */}
            <Card variant="glass">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Nearby Activity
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

            {/* Available Resources */}
            <Card variant="glass">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="h-5 w-5 mr-2" />
                  Available Resources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockResources.slice(0, 3).map((resource) => (
                    <div key={resource.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{resource.title}</p>
                          <p className="text-xs text-muted-foreground">
                            Qty: {resource.quantity} • {resource.location.address}
                          </p>
                        </div>
                        <Badge variant="success" size="sm">
                          Available
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Community Contribution */}
            <Card variant="ocean">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="h-5 w-5 mr-2" />
                  Community Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-2xl font-bold">85</div>
                  <p className="text-sm text-muted-foreground">Credibility Score</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Reports Verified</span>
                      <span>12/15</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Response Time</span>
                      <span>&lt; 5 min</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Community Rank</span>
                      <span>Top 10%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;