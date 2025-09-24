import React from 'react';
import { UserRole } from '@/types';
import PostComposer from '@/components/community/PostComposer';
import CommunityFeed from '@/components/community/CommunityFeed';
import NLPDashboard from '@/components/nlp/NLPDashboard';
import { mockCommunityPosts, mockTrendingTopics } from '@/data/mockData';
import { Card } from '@/components/ui/enhanced-card';
import { Badge } from '@/components/ui/badge-enhanced';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquare, TrendingUp, Brain, Users } from 'lucide-react';

interface CommunityFeedPageProps {
  userRole: UserRole;
}

const CommunityFeedPage: React.FC<CommunityFeedPageProps> = ({ userRole }) => {
  const handlePostSubmit = (post: any) => {
    console.log('New post submitted:', post);
    // In real app, this would send to backend
  };

  const handleLike = (postId: string) => {
    console.log('Liked post:', postId);
  };

  const handleComment = (postId: string) => {
    console.log('Commenting on post:', postId);
  };

  const handleShare = (postId: string) => {
    console.log('Sharing post:', postId);
  };

  const handlePin = (postId: string) => {
    console.log('Pinning post:', postId);
  };

  const handleVerify = (postId: string) => {
    console.log('Verifying post:', postId);
  };

  const mockSentiment = {
    positive: 45,
    negative: 23,
    neutral: 78,
    panic: 12,
    concerned: 34,
  };

  const mockKeywords = [
    'High Waves', 'Marina Beach', 'Coastal Flooding', 'Safety Alert',
    'Rescue Operations', 'Emergency Help', 'Ocean Safety', 'Weather Warning'
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Community Feed</h1>
          <p className="text-muted-foreground mt-2">
            Connect with your coastal community and share safety information
          </p>
        </div>
        <Badge variant={userRole === 'authority' ? 'warning' : userRole === 'volunteer' ? 'success' : 'info'} className="capitalize">
          {userRole} Account
        </Badge>
      </div>

      <Tabs defaultValue="feed" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="feed" className="flex items-center space-x-2">
            <MessageSquare className="h-4 w-4" />
            <span>Community Feed</span>
          </TabsTrigger>
          <TabsTrigger value="trending" className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4" />
            <span>Trending</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <Brain className="h-4 w-4" />
            <span>NLP Analytics</span>
          </TabsTrigger>
          <TabsTrigger value="community" className="flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Community Stats</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="feed" className="space-y-6">
          {/* Post Composer */}
          <PostComposer
            userRole={userRole}
            onSubmit={handlePostSubmit}
            placeholder={`Share what's happening in your area, ${userRole}...`}
          />

          {/* Community Feed */}
          <CommunityFeed
            posts={mockCommunityPosts}
            userRole={userRole}
            onLike={handleLike}
            onComment={handleComment}
            onShare={handleShare}
            onPin={handlePin}
            onVerify={handleVerify}
          />
        </TabsContent>

        <TabsContent value="trending" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Trending Hashtags
              </h3>
              <div className="space-y-3">
                {mockTrendingTopics.map((topic, index) => (
                  <div key={topic.keyword} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
                      <div>
                        <p className="font-medium">#{topic.keyword}</p>
                        <p className="text-sm text-muted-foreground">{topic.frequency} posts</p>
                      </div>
                    </div>
                    <Badge variant={topic.growth > 100 ? 'success' : 'outline'} size="sm">
                      +{topic.growth}%
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Community Activity</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Active Users</span>
                  <span className="font-bold">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Posts Today</span>
                  <span className="font-bold">156</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Verified Posts</span>
                  <span className="font-bold">89</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Safety Alerts Shared</span>
                  <span className="font-bold">23</span>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <NLPDashboard
            keywords={mockKeywords}
            sentiment={mockSentiment}
            trends={mockTrendingTopics}
          />
        </TabsContent>

        <TabsContent value="community" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <h3 className="text-2xl font-bold text-blue-600">1,247</h3>
              <p className="text-muted-foreground">Active Community Members</p>
            </Card>
            <Card className="p-6 text-center">
              <h3 className="text-2xl font-bold text-green-600">89%</h3>
              <p className="text-muted-foreground">Post Verification Rate</p>
            </Card>
            <Card className="p-6 text-center">
              <h3 className="text-2xl font-bold text-purple-600">32min</h3>
              <p className="text-muted-foreground">Average Response Time</p>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CommunityFeedPage;