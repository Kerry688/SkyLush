import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
}

export function StarRating({
  rating,
  totalStars = 5,
  className,
}: StarRatingProps) {
  const fullStars = Math.round(rating);
  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {[...Array(totalStars)].map((_, i) => (
        <Star
          key={i}
          className={cn(
            'h-4 w-4',
            i < fullStars
              ? 'fill-yellow-400 text-yellow-400'
              : 'fill-muted text-muted'
          )}
        />
      ))}
    </div>
  );
}
