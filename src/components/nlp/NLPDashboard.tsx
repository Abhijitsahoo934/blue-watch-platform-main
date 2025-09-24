import React from 'react';
import { Brain, TrendingUp, MessageSquare, AlertTriangle, Hash } from 'lucide-react';
import { Card } from '@/components/ui/enhanced-card';
import { Badge } from '@/components/ui/badge-enhanced';
import { Progress } from '@/components/ui/progress';
import { NLPAnalysis, TrendingTopic } from '@/types';

interface NLPDashboardProps {
  keywords: string[];
  sentiment: {
    positive: number;
    negative: number;
    neutral: number;
    panic: number;
    concerned: number;
  };
  trends: TrendingTopic[];
  realTimeData?: {
    postsAnalyzed: number;
    hazardsDetected: number;
    misinformationFlagged: number;
  };
}

const NLPDashboard: React.FC<NLPDashboardProps> = ({
  keywords,
  sentiment,
  trends,
  realTimeData = {
    postsAnalyzed: 1247,
    hazardsDetected: 23,
    misinformationFlagged: 5
  }
}) => {
  const getSentimentColor = (type: string) => {
    switch (type) {
      case 'positive': return 'text-green-600';
      case 'negative': return 'text-red-600';
      case 'panic': return 'text-red-800';
      case 'concerned': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  const getSentimentBg = (type: string) => {
    switch (type) {
      case 'positive': return 'bg-green-500';
      case 'negative': return 'bg-red-500';
      case 'panic': return 'bg-red-700';
      case 'concerned': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const total = sentiment.positive + sentiment.negative + sentiment.neutral + sentiment.panic + sentiment.concerned;

  return (
    <div className="space-y-6">
      {/* Real-time Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <Brain className="h-8 w-8 text-blue-500" />
            <div>
              <p className="text-2xl font-bold">{realTimeData.postsAnalyzed.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Posts Analyzed</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-8 w-8 text-orange-500" />
            <div>
              <p className="text-2xl font-bold">{realTimeData.hazardsDetected}</p>
              <p className="text-sm text-muted-foreground">Hazards Detected</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <MessageSquare className="h-8 w-8 text-red-500" />
            <div>
              <p className="text-2xl font-bold">{realTimeData.misinformationFlagged}</p>
              <p className="text-sm text-muted-foreground">Misinformation Flagged</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sentiment Analysis */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Brain className="h-5 w-5 mr-2" />
            Live Sentiment Analysis
          </h3>
          
          <div className="space-y-4">
            {/* Sentiment Breakdown */}
            <div className="space-y-2">
              {Object.entries(sentiment).map(([type, value]) => {
                const percentage = total > 0 ? (value / total) * 100 : 0;
                return (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${getSentimentBg(type)}`} />
                      <span className="capitalize text-sm">{type}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{value}</span>
                      <span className="text-xs text-muted-foreground">
                        ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Visual Progress Bars */}
            <div className="space-y-2">
              {Object.entries(sentiment).map(([type, value]) => {
                const percentage = total > 0 ? (value / total) * 100 : 0;
                return (
                  <div key={`${type}-bar`}>
                    <Progress 
                      value={percentage} 
                      className={`h-2 ${getSentimentColor(type)}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        {/* Trending Topics */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Trending Topics
          </h3>
          
          <div className="space-y-3">
            {trends.slice(0, 6).map((trend, index) => (
              <div key={trend.keyword} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-muted-foreground">
                    #{index + 1}
                  </span>
                  <div>
                    <p className="font-medium">{trend.keyword}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {trend.relatedHashtags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" size="sm" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-sm font-medium">{trend.frequency}</p>
                  <div className="flex items-center space-x-1">
                    <TrendingUp className={`h-3 w-3 ${
                      trend.growth > 0 ? 'text-green-500' : 'text-red-500'
                    }`} />
                    <span className={`text-xs ${
                      trend.growth > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {trend.growth > 0 ? '+' : ''}{trend.growth}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Extracted Keywords */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Hash className="h-5 w-5 mr-2" />
          Live Keyword Extraction
        </h3>
        
        <div className="flex flex-wrap gap-2">
          {keywords.map((keyword, index) => (
            <Badge
              key={keyword}
              variant={index < 5 ? "default" : "outline"}
              className="text-sm"
            >
              {keyword}
            </Badge>
          ))}
        </div>
        
        <div className="mt-4 text-xs text-muted-foreground">
          Automatically extracted from {realTimeData.postsAnalyzed} social media posts in real-time
        </div>
      </Card>
    </div>
  );
};

export default NLPDashboard;