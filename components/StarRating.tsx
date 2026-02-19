import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface StarRatingProps {
    rating: number;
    onRatingChange?: (rating: number) => void;
    readonly?: boolean;
    size?: 'sm' | 'md' | 'lg';
}

const StarRating: React.FC<StarRatingProps> = ({
    rating,
    onRatingChange,
    readonly = false,
    size = 'md'
}) => {
    const [hoverRating, setHoverRating] = useState(0);

    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8'
    };

    const handleClick = (value: number) => {
        if (!readonly && onRatingChange) {
            onRatingChange(value);
        }
    };

    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((value) => {
                const isFilled = value <= (hoverRating || rating);

                return (
                    <motion.button
                        key={value}
                        type="button"
                        onClick={() => handleClick(value)}
                        onMouseEnter={() => !readonly && setHoverRating(value)}
                        onMouseLeave={() => !readonly && setHoverRating(0)}
                        disabled={readonly}
                        whileHover={!readonly ? { scale: 1.2 } : {}}
                        whileTap={!readonly ? { scale: 0.9 } : {}}
                        className={`${readonly ? 'cursor-default' : 'cursor-pointer'} transition-all duration-200`}
                    >
                        <Star
                            className={`${sizeClasses[size]} transition-all duration-200 ${isFilled
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'fill-none text-zinc-600'
                                }`}
                        />
                    </motion.button>
                );
            })}
        </div>
    );
};

export default StarRating;
