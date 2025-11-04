
import React from 'react';
import type { Recommendation } from '../types';
import RecommendationCard from './RecommendationCard';
import LoadingSpinner from './LoadingSpinner';

interface RecommendationsProps {
  recommendations: Recommendation[];
  summary: string;
  isLoading: boolean;
  initialState: boolean;
}

const SkeletonCard: React.FC = () => (
    <div className="bg-surface rounded-xl p-5 shadow-lg border border-gray-700 animate-pulse">
        <div className="h-6 bg-gray-700 rounded w-3/4 mb-3"></div>
        <div className="h-4 bg-gray-700 rounded w-1/4"></div>
    </div>
);


const Recommendations: React.FC<RecommendationsProps> = ({ recommendations, summary, isLoading, initialState }) => {
    if (initialState) {
        return (
            <div className="bg-surface rounded-xl p-8 shadow-2xl border border-gray-700 text-center">
                 <div className="flex justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m0 10V7m0 10h-3.828a1 1 0 01-.707-.293l-4.172-4.171a1 1 0 010-1.414l4.172-4.171a1 1 0 01.707-.293H15" />
                    </svg>
                 </div>
                <h3 className="text-xl font-bold mb-2">Welcome to Your AI Event Planner</h3>
                <p className="text-subtle">Fill out the form to discover personalized venue recommendations grounded in real-world locations.</p>
            </div>
        )
    }

  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 shadow-2xl border border-gray-700">
      <h2 className="text-2xl font-bold mb-6 text-text">Venue Recommendations</h2>
      
      {isLoading && (
          <div className="space-y-4">
              <p className="text-subtle text-center">Eva is searching for the best venues for you...</p>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
          </div>
      )}

      {!isLoading && summary && (
        <div className="prose prose-invert prose-p:text-subtle mb-6 bg-gray-800/50 p-4 rounded-lg border border-gray-700">
            <p className="text-text font-medium italic">"Here are a few ideas to get you started! These places are highly rated and fit your criteria."</p>
            <p>{summary}</p>
        </div>
      )}
      
      {!isLoading && recommendations.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((rec, index) => (
            <RecommendationCard key={index} recommendation={rec} index={index}/>
          ))}
        </div>
      )}

      {!isLoading && !initialState && recommendations.length === 0 && (
        <div className="text-center py-10">
          <p className="text-subtle">No recommendations found. Try adjusting your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Recommendations;
