// Core types for Blue Sentinel Platform

export type UserRole = 'citizen' | 'volunteer' | 'authority';

export type HazardType = 
  | 'tsunami'
  | 'storm_surge'
  | 'high_waves'
  | 'coastal_flooding'
  | 'oil_spill'
  | 'cyclone'
  | 'erosion'
  | 'other';

export type SeverityLevel = 'low' | 'medium' | 'high' | 'critical';

export type ReportStatus = 'pending' | 'verified' | 'false_alarm' | 'resolved';

export type HelpRequestType = 'food' | 'shelter' | 'medical' | 'evacuation' | 'livestock' | 'transport';

export type ResourceType = 'food' | 'water' | 'shelter' | 'medical' | 'transportation' | 'equipment';

export type VerificationStatus = 'verified' | 'pending' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  location: string;
  verificationStatus: VerificationStatus;
  credibilityScore: number;
  avatar?: string;
  languages: string[];
  createdAt: Date;
}

export interface HazardReport {
  id: string;
  userId: string;
  user: User;
  type: HazardType;
  title: string;
  description: string;
  severity: SeverityLevel;
  location: {
    latitude: number;
    longitude: number;
    address: string;
    area: string;
    state: string;
  };
  media: string[];
  status: ReportStatus;
  verifiedBy?: string;
  verificationNotes?: string;
  affectedPeople: number;
  isEmergency: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  reportedTime: Date;
}

export interface HelpRequest {
  id: string;
  userId: string;
  user: User;
  type: HelpRequestType;
  title: string;
  description: string;
  urgency: SeverityLevel;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  peopleAffected: number;
  resourcesNeeded: string[];
  status: 'open' | 'in_progress' | 'fulfilled' | 'closed';
  assignedTo?: string;
  media: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Resource {
  id: string;
  providerId: string;
  provider: User;
  type: ResourceType;
  title: string;
  description: string;
  quantity: number;
  availability: 'available' | 'reserved' | 'unavailable';
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  verificationStatus: VerificationStatus;
  verifiedBy?: string;
  contactInfo: string;
  media: string[];
  createdAt: Date;
  expiresAt?: Date;
}

export interface Donation {
  id: string;
  donorId: string;
  donor: User;
  type: 'monetary' | 'material' | 'service';
  title: string;
  description: string;
  value: number;
  currency?: string;
  location?: {
    latitude: number;
    longitude: number;
    address: string;
  };
  status: 'pledged' | 'delivered' | 'verified' | 'distributed';
  targetHelpRequest?: string;
  verificationStatus: VerificationStatus;
  media: string[];
  createdAt: Date;
}

export interface SocialMediaPost {
  id: string;
  platform: 'twitter' | 'facebook' | 'instagram' | 'youtube';
  postId: string;
  authorName: string;
  authorHandle: string;
  content: string;
  media: string[];
  hashtags: string[];
  mentions: string[];
  location?: {
    latitude: number;
    longitude: number;
    address: string;
  };
  sentiment: 'positive' | 'negative' | 'neutral' | 'panic' | 'concerned';
  relevanceScore: number;
  isVerified: boolean;
  isMisinformation: boolean;
  engagement: {
    likes: number;
    shares: number;
    comments: number;
  };
  createdAt: Date;
  analyzedAt: Date;
}

export interface Alert {
  id: string;
  authorityId: string;
  authority: User;
  type: 'warning' | 'evacuation' | 'all_clear' | 'advisory';
  severity: SeverityLevel;
  title: string;
  message: string;
  location: {
    latitude: number;
    longitude: number;
    radius: number; // in kilometers
    areas: string[];
  };
  channels: ('sms' | 'push' | 'social' | 'email')[];
  languages: string[];
  isActive: boolean;
  expiresAt: Date;
  sentTo: number;
  deliveredTo: number;
  createdAt: Date;
}

export interface AnalyticsData {
  totalReports: number;
  activeReports: number;
  verifiedReports: number;
  responseTime: number; // in minutes
  affectedPeople: number;
  resourcesAllocated: number;
  alertsSent: number;
  socialMediaMentions: number;
  sentimentTrend: 'improving' | 'declining' | 'stable';
  hotspots: {
    location: string;
    reportCount: number;
    severity: SeverityLevel;
  }[];
  lastUpdated: Date;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  address?: string;
  accuracy?: number;
}

export interface MapMarker {
  id: string;
  type: 'hazard' | 'help' | 'resource' | 'alert';
  position: GeoLocation;
  severity: SeverityLevel;
  title: string;
  description: string;
  status: string;
  createdAt: Date;
}

// Community Social Feed Types
export interface CommunityPost {
  id: string;
  userId: string;
  user: User;
  content: string;
  media: string[];
  hashtags: string[];
  mentions: string[];
  language: string;
  isOfficial: boolean;
  isPinned: boolean;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  user: User;
  content: string;
  createdAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'hazard_alert' | 'post_interaction' | 'system_update' | 'emergency_broadcast';
  title: string;
  message: string;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
  actionUrl?: string;
  createdAt: Date;
}

// NLP Analysis Types
export interface NLPAnalysis {
  keywords: string[];
  sentiment: 'positive' | 'negative' | 'neutral' | 'panic' | 'concerned';
  confidence: number;
  hazardKeywords: string[];
  location?: string;
  urgency: SeverityLevel;
}

export interface TrendingTopic {
  keyword: string;
  frequency: number;
  sentiment: string;
  relatedHashtags: string[];
  growth: number; // percentage growth
}

// Language Support
export type SupportedLanguage = 'en' | 'hi' | 'or' | 'ta' | 'te' | 'bn' | 'gu' | 'mr';