
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import EventForm from './components/EventForm';
import Recommendations from './components/Recommendations';
import Chatbot from './components/Chatbot';
import { getVenueRecommendations, startChat } from './services/geminiService';
import type { EventDetails, Recommendation, LatLng } from './types';

const App: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<LatLng | null>(null);
  const [initialState, setInitialState] = useState(true);

  const getLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setError(null);
        },
        () => {
          setError('Geolocation is required to find nearby venues. Please enable it in your browser settings.');
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
    }
  }, []);
  
  useEffect(() => {
    getLocation();
    startChat();
  }, [getLocation]);

  const handleFormSubmit = async (details: EventDetails) => {
    if (!location) {
        setError('Could not get your location. Please ensure location services are enabled and try again.');
        getLocation(); // try again
        return;
    }
    
    setIsLoading(true);
    setError(null);
    setInitialState(false);
    setRecommendations([]);
    setSummary('');

    try {
      const result = await getVenueRecommendations(details, location);
      setSummary(result.text);
      setRecommendations(result.recommendations);
    } catch (e) {
      const err = e as Error;
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1 sticky top-28">
            <EventForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
          <div className="lg:col-span-2">
            {error && (
              <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg mb-6 text-center">
                <p className="font-bold">Error</p>
                <p>{error}</p>
              </div>
            )}
            <Recommendations 
              recommendations={recommendations} 
              summary={summary}
              isLoading={isLoading} 
              initialState={initialState}
            />
          </div>
        </div>
      </main>
      <Chatbot />
    </div>
  );
};

export default App;
