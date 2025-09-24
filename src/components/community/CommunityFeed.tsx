import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Hash, AtSign, Pin, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/enhanced-button';
import { Card } from '@/components/ui/enhanced-card';
import { Badge } from '@/components/ui/badge-enhanced';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CommunityPost, UserRole } from '@/types';
import { formatDistanceToNow } from 'date-fns';

interface CommunityFeedProps {
  posts: CommunityPost[];
  userRole: UserRole;
  onLike?: (postId: string) => void;
  onComment?: (postId: string) => void;
  onShare?: (postId: string) => void;
  onPin?: (postId: string) => void;
  onVerify?: (postId: string) => void;
}

const CommunityFeed: React.FC<CommunityFeedProps> = ({
  posts,
  userRole,
  onLike,
  onComment,
  onShare,
  onPin,
  onVerify
}) => {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const handleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
    onLike?.(postId);
  };

  const getUserBadge = (user: any) => {
    if (user.role === 'authority') {
      return <CheckCircle className="h-4 w-4 text-blue-500 ml-1" />;
    }
    if (user.role === 'volunteer') {
      return <Badge variant="success" size="sm" className="ml-2">Volunteer</Badge>;
    }
    return null;
  };

  const canModerate = userRole === 'volunteer' || userRole === 'authority';
  const canPin = userRole === 'volunteer' || userRole === 'authority';
  const canVerify = userRole === 'authority';

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <Card key={post.id} className="p-6">
          {/* Post Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Avatar>
                <AvatarImage src={post.user.avatar} />
                <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center">
                  <h4 className="font-semibold">{post.user.name}</h4>
                  {getUserBadge(post.user)}
                  {post.isPinned && <Pin className="h-4 w-4 text-primary ml-2" />}
                </div>
                <p className="text-sm text-muted-foreground">
                  {formatDistanceToNow(post.createdAt, { addSuffix: true })}
                </p>
              </div>
            </div>
            
            {/* Moderation Actions */}
            {canModerate && (
              <div className="flex space-x-2">
                {canPin && !post.isPinned && (
                  <Button variant="ghost" size="sm" onClick={() => onPin?.(post.id)}>
                    <Pin className="h-4 w-4" />
                  </Button>
                )}
                {canVerify && (
                  <Button variant="ghost" size="sm" onClick={() => onVerify?.(post.id)}>
                    <CheckCircle className="h-4 w-4" />
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Post Content */}
          <div className="mb-4">
            <p className="text-foreground leading-relaxed">{post.content}</p>
            
            {/* Hashtags and Mentions */}
            {(post.hashtags.length > 0 || post.mentions.length > 0) && (
              <div className="flex flex-wrap gap-2 mt-3">
                {post.hashtags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-blue-600">
                    <Hash className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
                {post.mentions.map((mention) => (
                  <Badge key={mention} variant="outline" className="text-green-600">
                    <AtSign className="h-3 w-3 mr-1" />
                    {mention.replace('@', '')}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Media */}
          {post.media.length > 0 && (
            <div className="mb-4">
              <div className="grid grid-cols-2 gap-2">
                {post.media.slice(0, 4).map((media, index) => (
                  <img
                    key={index}
                    src={media}
                    alt={`Post media ${index + 1}`}
                    className="rounded-lg object-cover h-48 w-full"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Engagement Stats */}
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
            <span>{post.engagement.likes} likes</span>
            <div className="flex space-x-4">
              <span>{post.engagement.comments} comments</span>
              <span>{post.engagement.shares} shares</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-3 border-t">
            <Button
              variant="ghost"
              size="sm"
              className={`flex items-center space-x-2 ${
                likedPosts.has(post.id) ? 'text-red-500' : 'text-muted-foreground'
              }`}
              onClick={() => handleLike(post.id)}
            >
              <Heart className={`h-4 w-4 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
              <span>Like</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center space-x-2 text-muted-foreground"
              onClick={() => onComment?.(post.id)}
            >
              <MessageCircle className="h-4 w-4" />
              <span>Comment</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center space-x-2 text-muted-foreground"
              onClick={() => onShare?.(post.id)}
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default CommunityFeed;