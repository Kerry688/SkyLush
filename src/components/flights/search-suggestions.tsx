'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  TrendingUp, 
  Star,
  MapPin,
  Calendar,
  Users,
  ArrowRight
} from 'lucide-react';

interface SearchSuggestion {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  type: 'trending' | 'seasonal' | 'deal' | 'popular';
  action: () => void;
}

interface SearchSuggestionsProps {
  onSuggestionClick: (suggestion: string) => void;
}

export function SearchSuggestions({ onSuggestionClick }: SearchSuggestionsProps) {
  const suggestions: SearchSuggestion[] = [
    {
      id: 'weekend-getaway',
      title: 'Weekend Getaway',
      description: 'Quick trips for the weekend',
      icon: <Calendar className="h-4 w-4" />,
      type: 'trending',
      action: () => onSuggestionClick('weekend')
    },
    {
      id: 'business-travel',
      title: 'Business Travel',
      description: 'Efficient routes for business',
      icon: <Users className="h-4 w-4" />,
      type: 'popular',
      action: () => onSuggestionClick('business')
    },
    {
      id: 'summer-vacation',
      title: 'Summer Vacation',
      description: 'Best destinations for summer',
      icon: <Star className="h-4 w-4" />,
      type: 'seasonal',
      action: () => onSuggestionClick('summer')
    },
    {
      id: 'budget-travel',
      title: 'Budget Travel',
      description: 'Affordable flight options',
      icon: <TrendingUp className="h-4 w-4" />,
      type: 'deal',
      action: () => onSuggestionClick('budget')
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'trending': return 'bg-orange-100 text-orange-800';
      case 'seasonal': return 'bg-blue-100 text-blue-800';
      case 'deal': return 'bg-green-100 text-green-800';
      case 'popular': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-primary" />
        Search Suggestions
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {suggestions.map((suggestion) => (
          <Card 
            key={suggestion.id}
            className="cursor-pointer hover:shadow-md transition-all duration-200 group"
            onClick={suggestion.action}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                  {suggestion.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-sm">{suggestion.title}</h4>
                    <Badge 
                      variant="secondary" 
                      className={`text-xs ${getTypeColor(suggestion.type)}`}
                    >
                      {suggestion.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {suggestion.description}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
