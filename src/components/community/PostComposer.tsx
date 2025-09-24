import React, { useState } from 'react';
import { Image, Video, Hash, AtSign, Send, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/enhanced-button';
import { Card } from '@/components/ui/enhanced-card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge-enhanced';
import { UserRole } from '@/types';

interface PostComposerProps {
  userRole: UserRole;
  onSubmit?: (post: {
    content: string;
    media: string[];
    hashtags: string[];
    mentions: string[];
    isOfficial?: boolean;
  }) => void;
  placeholder?: string;
  maxLength?: number;
}

const PostComposer: React.FC<PostComposerProps> = ({
  userRole,
  onSubmit,
  placeholder = "Share what's happening in your coastal area...",
  maxLength = 280
}) => {
  const [content, setContent] = useState('');
  const [media, setMedia] = useState<string[]>([]);
  const [isOfficial, setIsOfficial] = useState(false);

  const extractHashtags = (text: string): string[] => {
    const hashtags = text.match(/#[a-zA-Z0-9_]+/g) || [];
    return hashtags.map(tag => tag.slice(1)); // Remove # symbol
  };

  const extractMentions = (text: string): string[] => {
    const mentions = text.match(/@[a-zA-Z0-9_]+/g) || [];
    return mentions;
  };

  const handleSubmit = () => {
    if (!content.trim()) return;

    const hashtags = extractHashtags(content);
    const mentions = extractMentions(content);

    onSubmit?.({
      content: content.trim(),
      media,
      hashtags,
      mentions,
      isOfficial: isOfficial && userRole === 'authority'
    });

    // Reset form
    setContent('');
    setMedia([]);
    setIsOfficial(false);
  };

  const handleMediaUpload = (type: 'image' | 'video') => {
    // Simulate media upload
    const mockMedia = type === 'image' ? '/api/placeholder/400/300' : '/api/placeholder/400/300';
    setMedia(prev => [...prev, mockMedia]);
  };

  const canPostOfficial = userRole === 'authority';
  const hasLocationAccess = userRole === 'volunteer' || userRole === 'authority';

  return (
    <Card className="p-6 mb-6">
      <div className="space-y-4">
        {/* Role Indicator */}
        <div className="flex items-center justify-between">
          <Badge 
            variant={userRole === 'authority' ? 'warning' : userRole === 'volunteer' ? 'success' : 'info'}
            className="capitalize"
          >
            {userRole} Account
          </Badge>
          
          {canPostOfficial && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="official"
                checked={isOfficial}
                onChange={(e) => setIsOfficial(e.target.checked)}
                className="rounded"
              />
              <label htmlFor="official" className="text-sm font-medium">
                Official Post
              </label>
            </div>
          )}
        </div>

        {/* Text Input */}
        <div>
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={placeholder}
            className="min-h-[100px] resize-none"
            maxLength={maxLength}
          />
          <div className="flex justify-between items-center mt-2">
            <div className="text-sm text-muted-foreground">
              Use #hashtags and @mentions to increase reach
            </div>
            <div className="text-sm text-muted-foreground">
              {content.length}/{maxLength}
            </div>
          </div>
        </div>

        {/* Media Preview */}
        {media.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {media.map((item, index) => (
              <div key={index} className="relative">
                <img
                  src={item}
                  alt={`Upload ${index + 1}`}
                  className="rounded-lg object-cover h-24 w-full"
                />
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute top-1 right-1 h-6 w-6 p-0"
                  onClick={() => setMedia(prev => prev.filter((_, i) => i !== index))}
                >
                  ×
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Action Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleMediaUpload('image')}
              className="text-muted-foreground"
            >
              <Image className="h-4 w-4 mr-1" />
              Photo
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleMediaUpload('video')}
              className="text-muted-foreground"
            >
              <Video className="h-4 w-4 mr-1" />
              Video
            </Button>

            {hasLocationAccess && (
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground"
              >
                <MapPin className="h-4 w-4 mr-1" />
                Location
              </Button>
            )}
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!content.trim()}
            className="flex items-center space-x-2"
          >
            <Send className="h-4 w-4" />
            <span>Post</span>
          </Button>
        </div>

        {/* Quick Hashtag Suggestions */}
        <div className="flex flex-wrap gap-2">
          {['OceanSafety', 'CoastalAlert', 'CommunityHelp', 'WeatherUpdate'].map((tag) => (
            <Button
              key={tag}
              variant="outline"
              size="sm"
              onClick={() => setContent(prev => prev + ` #${tag}`)}
              className="text-xs"
            >
              <Hash className="h-3 w-3 mr-1" />
              {tag}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default PostComposer;