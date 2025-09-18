'use client';
import { useState, useEffect } from 'react';
import { getPersonalizedRecommendations } from '@/lib/actions';
import { userProfile } from '@/lib/data';
import type { PersonalizedTravelRecommendationsOutput } from '@/ai/flows/personalized-travel-recommendations';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Wand2, Plane, Hotel, Sparkles } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] =
    useState<PersonalizedTravelRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setIsLoading(true);
      const result = await getPersonalizedRecommendations({
        userTravelHistory: userProfile.travelHistory,
        userPreferences: userProfile.preferences,
      });
      setRecommendations(result);
      setIsLoading(false);
    };
    fetchRecommendations();
  }, []);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-headline text-4xl font-bold flex items-center gap-2">
          <Wand2 className="w-8 h-8" /> Curated For You
        </h1>
        <p className="text-muted-foreground mt-2">
          Personalized travel recommendations based on your unique style.
        </p>
      </header>

      {isLoading ? (
        <LoadingSkeleton />
      ) : (
        recommendations && (
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Why These Recommendations?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {recommendations.reasons}
                </p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2">
                    <Plane className="w-5 h-5 text-primary" />
                    Flight Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {recommendations.flightRecommendations}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2">
                    <Hotel className="w-5 h-5 text-primary" />
                    Hotel Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {recommendations.hotelRecommendations}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )
      )}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-3/5" />
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </CardContent>
      </Card>
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
