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
  BarChart3, 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  MapPin,
  Send,
  Filter,
  Download,
  RefreshCw,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Radio,
  Globe,
  Smartphone,
  MessageSquare
} from 'lucide-react';
import SocialMediaAnalytics from '@/components/social/SocialMediaAnalytics';
import { mockAnalyticsData, mockHazardReports, mockMapMarkers, mockSocialMediaPosts, mockAlerts } from '@/data/mockData';
import { SeverityLevel } from '@/types';

const AuthorityDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'reports' | 'social' | 'alerts' | 'resources'>('overview');
  const [alertForm, setAlertForm] = useState({
    type: 'warning' as 'warning' | 'evacuation' | 'all_clear' | 'advisory',
    severity: '' as SeverityLevel,
    title: '',
    message: '',
    areas: [] as string[],
    radius: 10,
  });

  const [timeFilter, setTimeFilter] = useState('24h');
  const [severityFilter, setSeverityFilter] = useState('all');

  const filteredReports = mockHazardReports.filter(report => {
    if (severityFilter !== 'all' && report.severity !== severityFilter) return false;
    // Add time filtering logic here
    return true;
  });

  const handleSendAlert = () => {
    console.log('Alert sent:', alertForm);
    setAlertForm({
      type: 'warning',
      severity: '' as SeverityLevel,
      title: '',
      message: '',
      areas: [],
      radius: 10,
    });
  };

  const handleReportAction = (reportId: string, action: 'verify' | 'reject') => {
    console.log(`Report ${reportId} ${action}ed`);
  };

  const sentimentStats = {
    positive: 25,
    negative: 35,
    neutral: 30,
    panic: 10,
  };

  const tabContent = {
    overview: (
      <div className="space-y-6">
        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Active Reports"
            value={mockAnalyticsData.activeReports}
            description="Requiring attention"
            icon={AlertTriangle}
            variant="ocean"
            trend="up"
            trendValue="12%"
            status="warning"
          />
          <StatsCard
            title="Response Time"
            value={`${mockAnalyticsData.responseTime}m`}
            description="Average response"
            icon={Clock}
            variant="wave"
            trend="down"
            trendValue="15%"
            status="success"
          />
          <StatsCard
            title="Affected People"
            value={mockAnalyticsData.affectedPeople.toLocaleString()}
            description="Coastal residents"
            icon={Users}
            variant="depth"
            trend="stable"
            trendValue="2%"
          />
          <StatsCard
            title="Verification Rate"
            value="95%"
            description="Report accuracy"
            icon={CheckCircle}
            variant="glass"
            trend="up"
            trendValue="3%"
            status="success"
          />
        </div>

        {/* Situation Map */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Real-time Situation Map
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <MapView
              markers={mockMapMarkers}
              center={{ lat: 13.0827, lng: 80.2707 }}
              className="h-96"
            />
          </CardContent>
        </Card>

        {/* Hotspots and Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card variant="ocean">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Risk Hotspots
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockAnalyticsData.hotspots.map((hotspot, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                    <div>
                      <p className="font-medium">{hotspot.location}</p>
                      <p className="text-sm text-muted-foreground">{hotspot.reportCount} active reports</p>
                    </div>
                    <Badge 
                      variant={hotspot.severity === 'high' ? 'danger' : hotspot.severity === 'medium' ? 'warning' : 'success'}
                    >
                      {hotspot.severity}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card variant="wave">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Trend Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-background/50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Report Volume</span>
                    <Badge variant="success">+12%</Badge>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
                <div className="p-3 bg-background/50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Response Time</span>
                    <Badge variant="success">-15%</Badge>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>
                <div className="p-3 bg-background/50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Public Sentiment</span>
                    <Badge variant="glass">Stable</Badge>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-warning h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    ),

    reports: (
      <div className="space-y-6">
        {/* Filters */}
        <Card variant="glass">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-4">
              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1h">Last Hour</SelectItem>
                  <SelectItem value="24h">Last 24 Hours</SelectItem>
                  <SelectItem value="7d">Last Week</SelectItem>
                  <SelectItem value="30d">Last Month</SelectItem>
                </SelectContent>
              </Select>
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severity</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        <div className="space-y-4">
          {filteredReports.map((report) => (
            <Card key={report.id} variant="interactive">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge 
                        variant={report.severity === 'high' ? 'danger' : report.severity === 'medium' ? 'warning' : 'success'}
                        size="sm"
                      >
                        {report.severity}
                      </Badge>
                      <Badge 
                        variant={report.status === 'verified' ? 'verified' : report.status === 'pending' ? 'pending' : 'rejected'}
                        size="sm"
                      >
                        {report.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        ID: {report.id}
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
                    {report.status === 'pending' && (
                      <>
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
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    ),

    social: (
      <div className="space-y-6">
        <SocialMediaAnalytics userRole="authority" />
      </div>
    ),

    alerts: (
      <div className="space-y-6">
        {/* Alert Broadcasting */}
        <Card variant="wave">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Radio className="h-5 w-5 mr-2" />
              Broadcast Emergency Alert
            </CardTitle>
            <CardDescription>
              Send targeted alerts to coastal communities
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Alert Type</label>
                <Select value={alertForm.type} onValueChange={(value) => setAlertForm(prev => ({ ...prev, type: value as any }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="warning">⚠️ Warning</SelectItem>
                    <SelectItem value="evacuation">🚨 Evacuation</SelectItem>
                    <SelectItem value="all_clear">✅ All Clear</SelectItem>
                    <SelectItem value="advisory">ℹ️ Advisory</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Severity</label>
                <Select value={alertForm.severity} onValueChange={(value) => setAlertForm(prev => ({ ...prev, severity: value as SeverityLevel }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">🟢 Low</SelectItem>
                    <SelectItem value="medium">🟡 Medium</SelectItem>
                    <SelectItem value="high">🟠 High</SelectItem>
                    <SelectItem value="critical">🔴 Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Alert Title</label>
              <Input
                placeholder="Brief alert title"
                value={alertForm.title}
                onChange={(e) => setAlertForm(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Alert Message</label>
              <Textarea
                placeholder="Detailed alert message..."
                rows={4}
                value={alertForm.message}
                onChange={(e) => setAlertForm(prev => ({ ...prev, message: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Affected Areas</label>
                <Input
                  placeholder="Select areas (comma separated)"
                  value={alertForm.areas.join(', ')}
                  onChange={(e) => setAlertForm(prev => ({ ...prev, areas: e.target.value.split(', ') }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Radius (km)</label>
                <Input
                  type="number"
                  min="1"
                  max="100"
                  value={alertForm.radius}
                  onChange={(e) => setAlertForm(prev => ({ ...prev, radius: parseInt(e.target.value) || 10 }))}
                />
              </div>
            </div>

            <div className="flex space-x-4">
              <Button variant="wave" onClick={handleSendAlert} className="flex-1">
                <Send className="h-4 w-4 mr-2" />
                Broadcast Alert
              </Button>
              <Button variant="outline">
                Preview
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
            <CardDescription>
              Previously sent emergency alerts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAlerts.map((alert) => (
                <div key={alert.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant={alert.severity === 'high' ? 'danger' : 'warning'}>
                          {alert.severity}
                        </Badge>
                        <Badge variant={alert.isActive ? 'active' : 'glass'} size="sm">
                          {alert.isActive ? 'Active' : 'Expired'}
                        </Badge>
                      </div>
                      <h4 className="font-semibold">{alert.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-2">
                        <span>📍 {alert.location.areas.join(', ')}</span>
                        <span>📊 {alert.deliveredTo}/{alert.sentTo} delivered</span>
                        <span>⏰ {alert.createdAt.toLocaleString()}</span>
                      </div>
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
        <Card variant="depth">
          <CardHeader>
            <CardTitle>Resource Management</CardTitle>
            <CardDescription>
              Coordinate disaster response resources and personnel
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <p className="text-muted-foreground">Resource management interface coming soon...</p>
              <p className="text-sm text-muted-foreground mt-2">
                Track emergency response teams, equipment, and relief supplies
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    ),
  };

  return (
    <div className="min-h-screen bg-gradient-surface p-4">
      <div className="container mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-ocean bg-clip-text text-transparent">
              Authority Command Center
            </h1>
            <p className="text-muted-foreground">
              Comprehensive ocean hazard management and emergency response
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Data
            </Button>
            <Button variant="ocean">
              <Radio className="h-4 w-4 mr-2" />
              Emergency Broadcast
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 bg-background/80 p-2 rounded-lg backdrop-blur-sm overflow-x-auto">
          {[
            { key: 'overview', label: 'Overview', icon: BarChart3 },
            { key: 'reports', label: 'Reports', icon: AlertTriangle },
            { key: 'social', label: 'Social Analytics', icon: MessageSquare },
            { key: 'alerts', label: 'Alert System', icon: Radio },
            { key: 'resources', label: 'Resources', icon: Users },
          ].map((tab) => (
            <Button
              key={tab.key}
              variant={activeTab === tab.key ? 'ocean' : 'ghost'}
              className="flex-shrink-0"
              onClick={() => setActiveTab(tab.key as any)}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Main Content */}
        {tabContent[activeTab]}
      </div>
    </div>
  );
};

export default AuthorityDashboard;