import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/enhanced-card';
import { Button } from '@/components/ui/enhanced-button';
import { Badge } from '@/components/ui/badge-enhanced';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import MapView from '@/components/common/MapView';
import { 
  TrendingUp, 
  MessageSquare, 
  Filter, 
  Search, 
  MapPin,
  ThumbsUp,
  Share2,
  MessageCircle,
  Flag,
  CheckCircle,
  AlertTriangle,
  Eye,
  Calendar,
  BarChart3,
  Zap,
  Globe,
  Users,
  Clock,
  Target,
  Smartphone
} from 'lucide-react';
import { mockSocialMediaPosts, mockMapMarkers } from '@/data/mockData';
import { UserRole } from '@/types';

interface SocialMediaAnalyticsProps {
  userRole: UserRole;
}

const SocialMediaAnalytics: React.FC<SocialMediaAnalyticsProps> = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState<'feed' | 'analytics' | 'trending' | 'map'>('feed');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [sentimentFilter, setSentimentFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('24h');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter posts based on user role and filters
  const filteredPosts = mockSocialMediaPosts.filter(post => {
    if (platformFilter !== 'all' && post.platform !== platformFilter) return false;
    if (sentimentFilter !== 'all' && post.sentiment !== sentimentFilter) return false;
    if (searchQuery && !post.content.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Role-based stats calculation
  const sentimentStats = {
    positive: Math.round((filteredPosts.filter(p => p.sentiment === 'positive').length / filteredPosts.length) * 100),
    negative: Math.round((filteredPosts.filter(p => p.sentiment === 'negative').length / filteredPosts.length) * 100),
    neutral: Math.round((filteredPosts.filter(p => p.sentiment === 'neutral').length / filteredPosts.length) * 100),
    panic: Math.round((filteredPosts.filter(p => p.sentiment === 'panic').length / filteredPosts.length) * 100),
    concerned: Math.round((filteredPosts.filter(p => p.sentiment === 'concerned').length / filteredPosts.length) * 100),
  };

  const trendingHashtags = [
    { tag: 'ChennaiAlert', count: 1247, change: '+23%' },
    { tag: 'HighWaves', count: 892, change: '+45%' },
    { tag: 'SafetyFirst', count: 756, change: '+12%' },
    { tag: 'KeralaFlood', count: 634, change: '+67%' },
    { tag: 'CoastGuardIndia', count: 445, change: '+8%' },
  ];

  const handlePostVerification = (postId: string, action: 'verify' | 'flag') => {
    console.log(`Post ${postId} ${action}ed by ${userRole}`);
  };

  // Role-based rendering functions
  const renderCitizenInterface = () => (
    <div className="space-y-6">
      {/* Simple Stats for Citizens */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card variant="glass">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{filteredPosts.length}</p>
                <p className="text-sm text-muted-foreground">Recent Posts</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card variant="wave">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-accent" />
              <div>
                <p className="text-2xl font-bold">{trendingHashtags.length}</p>
                <p className="text-sm text-muted-foreground">Trending Topics</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card variant="ocean">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <MapPin className="h-8 w-8 text-success" />
              <div>
                <p className="text-2xl font-bold">7</p>
                <p className="text-sm text-muted-foreground">Active Locations</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Simple Feed */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Globe className="h-5 w-5 mr-2" />
            Ocean Safety Updates
          </CardTitle>
          <CardDescription>Recent social media updates about ocean conditions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPosts.slice(0, 5).map((post) => (
              <div key={post.id} className="p-4 border rounded-lg bg-background/50">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                      {post.platform.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <p className="font-semibold text-sm">{post.authorName}</p>
                      {post.isVerified && <CheckCircle className="h-4 w-4 text-primary" />}
                    </div>
                    <p className="text-sm mb-2">{post.content}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span>📍 {post.location?.address.split(',')[0]}</span>
                      <span>⏰ {post.createdAt.toLocaleTimeString()}</span>
                      <Badge variant="outline" size="sm">{post.sentiment}</Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderVolunteerInterface = () => (
    <div className="space-y-6">
      {/* Enhanced Stats for Volunteers */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card variant="wave">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{filteredPosts.length}</p>
                <p className="text-sm text-muted-foreground">Posts to Review</p>
              </div>
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{filteredPosts.filter(p => p.isVerified).length}</p>
                <p className="text-sm text-muted-foreground">Verified Posts</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card variant="ocean">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{filteredPosts.filter(p => p.isMisinformation).length}</p>
                <p className="text-sm text-muted-foreground">Flagged Content</p>
              </div>
              <Flag className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card variant="depth">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">92%</p>
                <p className="text-sm text-muted-foreground">Accuracy Rate</p>
              </div>
              <Target className="h-8 w-8 text-info" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Volunteer Filters */}
      <Card variant="glass">
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <Select value={platformFilter} onValueChange={setPlatformFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Platforms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                <SelectItem value="twitter">Twitter</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Sentiment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sentiment</SelectItem>
                <SelectItem value="positive">Positive</SelectItem>
                <SelectItem value="negative">Negative</SelectItem>
                <SelectItem value="neutral">Neutral</SelectItem>
                <SelectItem value="panic">Panic</SelectItem>
                <SelectItem value="concerned">Concerned</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex-1 min-w-64">
              <Input
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Volunteer Feed with Verification Tools */}
      <Card variant="interactive">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Flag className="h-5 w-5 mr-2" />
            Community Verification Queue
          </CardTitle>
          <CardDescription>Verify and validate social media posts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div key={post.id} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                        {post.platform.charAt(0).toUpperCase()}
                      </div>
                      <p className="font-semibold">{post.authorName}</p>
                      <span className="text-xs text-muted-foreground">@{post.authorHandle}</span>
                      {post.isVerified && <CheckCircle className="h-4 w-4 text-primary" />}
                    </div>
                    <p className="text-sm mb-2">{post.content}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>📍 {post.location?.address}</span>
                        <span>⏰ {post.createdAt.toLocaleString()}</span>
                        <span>🎯 {post.relevanceScore}% relevant</span>
                      </div>
                      <div className="flex space-x-2">
                        <Badge 
                          variant={
                            post.sentiment === 'positive' ? 'success' :
                            post.sentiment === 'negative' ? 'danger' :
                            post.sentiment === 'panic' ? 'warning' : 'default'
                          }
                          size="sm"
                        >
                          {post.sentiment}
                        </Badge>
                        {post.isMisinformation && (
                          <Badge variant="danger" size="sm">Misinformation</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <Button 
                      variant="success" 
                      size="sm"
                      onClick={() => handlePostVerification(post.id, 'verify')}
                    >
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="warning" 
                      size="sm"
                      onClick={() => handlePostVerification(post.id, 'flag')}
                    >
                      <Flag className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAuthorityInterface = () => (
    <div className="space-y-6">
      {/* Comprehensive Analytics for Authorities */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card variant="ocean">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{filteredPosts.length}</p>
                <p className="text-sm text-muted-foreground">Total Mentions</p>
              </div>
              <MessageSquare className="h-8 w-8 text-primary" />
            </div>
            <div className="mt-2">
              <Badge variant="success" size="sm">+12% from yesterday</Badge>
            </div>
          </CardContent>
        </Card>
        <Card variant="wave">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{sentimentStats.positive}%</p>
                <p className="text-sm text-muted-foreground">Positive Sentiment</p>
              </div>
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
            <div className="mt-2">
              <Badge variant="success" size="sm">+5% improvement</Badge>
            </div>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{filteredPosts.filter(p => p.isMisinformation).length}</p>
                <p className="text-sm text-muted-foreground">Misinformation</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-danger" />
            </div>
            <div className="mt-2">
              <Badge variant="success" size="sm">-2.3% this week</Badge>
            </div>
          </CardContent>
        </Card>
        <Card variant="depth">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Viral Posts</p>
              </div>
              <Zap className="h-8 w-8 text-warning" />
            </div>
            <div className="mt-2">
              <Badge variant="warning" size="sm">High engagement</Badge>
            </div>
          </CardContent>
        </Card>
        <Card variant="floating">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">4.2M</p>
                <p className="text-sm text-muted-foreground">Total Reach</p>
              </div>
              <Users className="h-8 w-8 text-info" />
            </div>
            <div className="mt-2">
              <Badge variant="info" size="sm">Estimated audience</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Advanced Analytics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sentiment Analysis */}
        <Card variant="depth">
          <CardHeader>
            <CardTitle>Real-time Sentiment Analysis</CardTitle>
            <CardDescription>Public sentiment across all platforms</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(sentimentStats).map(([sentiment, percentage]) => (
                <div key={sentiment} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${
                      sentiment === 'positive' ? 'bg-success' :
                      sentiment === 'negative' ? 'bg-danger' :
                      sentiment === 'panic' ? 'bg-warning' : 'bg-muted-foreground'
                    }`}></div>
                    <span className="capitalize text-sm">{sentiment}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-semibold">{percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Trending Analysis */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle>Trending Keywords</CardTitle>
            <CardDescription>Most mentioned hashtags and keywords</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {trendingHashtags.map((hashtag, index) => (
                <div key={hashtag.tag} className="flex items-center justify-between p-2 bg-background/50 rounded">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-muted-foreground">#{index + 1}</span>
                    <span className="font-medium">#{hashtag.tag}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">{hashtag.count.toLocaleString()}</div>
                    <Badge variant="success" size="sm">{hashtag.change}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Advanced Filters */}
      <Card variant="interactive">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <Select value={platformFilter} onValueChange={setPlatformFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                <SelectItem value="twitter">Twitter</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Sentiment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sentiment</SelectItem>
                <SelectItem value="positive">Positive</SelectItem>
                <SelectItem value="negative">Negative</SelectItem>
                <SelectItem value="neutral">Neutral</SelectItem>
                <SelectItem value="panic">Panic</SelectItem>
                <SelectItem value="concerned">Concerned</SelectItem>
              </SelectContent>
            </Select>
            <Select value={timeFilter} onValueChange={setTimeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Time Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">Last Hour</SelectItem>
                <SelectItem value="24h">Last 24 Hours</SelectItem>
                <SelectItem value="7d">Last Week</SelectItem>
                <SelectItem value="30d">Last Month</SelectItem>
              </SelectContent>
            </Select>
            <Input
              placeholder="Search keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button variant="ocean">
              <Filter className="h-4 w-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Feed with Full Metadata */}
      <Card variant="interactive">
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-5 w-5 mr-2" />
            Social Intelligence Feed
          </CardTitle>
          <CardDescription>Complete social media monitoring with analytics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div key={post.id} className="p-4 border rounded-lg bg-background/30">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                        <Smartphone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold">{post.authorName}</p>
                        <p className="text-xs text-muted-foreground">@{post.authorHandle} • {post.platform}</p>
                      </div>
                      {post.isVerified && <CheckCircle className="h-4 w-4 text-primary" />}
                    </div>
                    <p className="text-sm mb-3">{post.content}</p>
                    
                    {/* Advanced Metadata */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                      <div>
                        <span className="text-muted-foreground">Location:</span>
                        <p className="font-medium">{post.location?.address}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Relevance:</span>
                        <p className="font-medium">{post.relevanceScore}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Engagement:</span>
                        <p className="font-medium">{(post.engagement.likes + post.engagement.shares + post.engagement.comments).toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Posted:</span>
                        <p className="font-medium">{post.createdAt.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* Engagement Stats */}
                    <div className="flex items-center space-x-6 mt-3 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{post.engagement.likes.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Share2 className="h-4 w-4" />
                        <span>{post.engagement.shares.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{post.engagement.comments.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Hashtags */}
                    {post.hashtags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {post.hashtags.map((tag, index) => (
                          <Badge key={index} variant="outline" size="sm">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col space-y-2 ml-4">
                    <Badge 
                      variant={
                        post.sentiment === 'positive' ? 'success' :
                        post.sentiment === 'negative' ? 'danger' :
                        post.sentiment === 'panic' ? 'warning' : 'default'
                      }
                      size="sm"
                    >
                      {post.sentiment}
                    </Badge>
                    {post.isMisinformation && (
                      <Badge variant="danger" size="sm">Misinformation</Badge>
                    )}
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'feed':
        if (userRole === 'citizen') return renderCitizenInterface();
        if (userRole === 'volunteer') return renderVolunteerInterface();
        return renderAuthorityInterface();
      
      case 'analytics':
        return (
          <Card variant="depth">
            <CardHeader>
              <CardTitle>Advanced Analytics</CardTitle>
              <CardDescription>Deep insights into social media trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <BarChart3 className="h-16 w-16 text-primary mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">Advanced Analytics Dashboard</h3>
                <p className="text-muted-foreground">Detailed analytics and trend analysis</p>
              </div>
            </CardContent>
          </Card>
        );
      
      case 'trending':
        return (
          <Card variant="glass">
            <CardHeader>
              <CardTitle>Trending Topics</CardTitle>
              <CardDescription>Most popular hashtags and keywords</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {trendingHashtags.map((hashtag, index) => (
                  <div key={hashtag.tag} className="p-4 bg-background/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-lg">#{hashtag.tag}</span>
                      <Badge variant="success">{hashtag.change}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{hashtag.count.toLocaleString()} mentions</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      
      case 'map':
        return (
          <Card variant="ocean">
            <CardHeader>
              <CardTitle>Social Media Activity Map</CardTitle>
              <CardDescription>Geographic distribution of social media posts</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <MapView
                markers={mockMapMarkers}
                center={{ lat: 13.0827, lng: 80.2707 }}
                className="h-96"
              />
            </CardContent>
          </Card>
        );
      
      default:
        return renderCitizenInterface();
    }
  };

  const getTabsForRole = () => {
    const baseTabs = [
      { key: 'feed', label: 'Social Feed', icon: MessageSquare },
      { key: 'trending', label: 'Trending', icon: TrendingUp },
      { key: 'map', label: 'Activity Map', icon: MapPin },
    ];

    if (userRole === 'authority') {
      baseTabs.splice(1, 0, { key: 'analytics', label: 'Analytics', icon: BarChart3 });
    }

    return baseTabs;
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex space-x-2 bg-background/80 p-2 rounded-lg backdrop-blur-sm">
        {getTabsForRole().map((tab) => (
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

      {/* Tab Content */}
      {renderTabContent()}
    </div>
  );
};

export default SocialMediaAnalytics;