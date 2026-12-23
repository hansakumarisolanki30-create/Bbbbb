import {
  Award,
  BarChart3,
  Calendar,
  Cpu,
  Flag,
  Globe,
  IndianRupee,
  Landmark,
  Layers,
  Leaf,
  MapPin,
  Palette,
  Shield,
  Sparkles,
  Trophy,
  User,
} from 'lucide-react';

interface TopicIconProps {
  iconKey: string;
  className?: string;
}

export function TopicIcon({ iconKey, className = 'w-4 h-4' }: TopicIconProps) {
  switch (iconKey) {
    case 'map-pin':
      return <MapPin className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'bar-chart':
      return <BarChart3 className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'landmark':
      return <Landmark className={className} />;
    case 'indian-rupee':
      return <IndianRupee className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'flag':
      return <Flag className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'user':
      return <User className={className} />;
    case 'calendar':
      return <Calendar className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}
