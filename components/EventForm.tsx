
import React, { useState } from 'react';
import type { EventDetails } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface EventFormProps {
  onSubmit: (details: EventDetails) => void;
  isLoading: boolean;
}

const EventForm: React.FC<EventFormProps> = ({ onSubmit, isLoading }) => {
  const [eventType, setEventType] = useState('Wedding');
  const [guestCount, setGuestCount] = useState(100);
  const [budget, setBudget] = useState(10000);
  const [date, setDate] = useState(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ eventType, guestCount, budget, date });
  };

  // FIX: Made the 'children' prop optional to resolve TypeScript errors.
  const InputField = ({ label, children }: { label: string, children?: React.ReactNode }) => (
    <div>
      <label className="block text-sm font-medium text-subtle mb-1">{label}</label>
      {children}
    </div>
  );

  return (
    <div className="bg-surface rounded-xl p-6 md:p-8 shadow-2xl border border-gray-700">
      <h2 className="text-2xl font-bold mb-6 text-center text-text">Plan Your Perfect Event</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <InputField label="Type of Event">
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="w-full bg-gray-800 border-gray-600 text-text rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary transition"
          >
            <option>Wedding</option>
            <option>Conference</option>
            <option>Birthday Party</option>
            <option>Corporate Retreat</option>
            <option>Team Building</option>
          </select>
        </InputField>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label={`Guests: ${guestCount}`}>
                <input
                    type="range"
                    min="10"
                    max="1000"
                    step="10"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                />
            </InputField>
            <InputField label={`Budget: $${budget.toLocaleString()}`}>
                <input
                    type="range"
                    min="500"
                    max="100000"
                    step="500"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-secondary"
                />
            </InputField>
        </div>

        <InputField label="Event Date">
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-gray-800 border-gray-600 text-text rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary transition"
          />
        </InputField>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-300 flex items-center justify-center space-x-2"
        >
          {isLoading ? <LoadingSpinner /> : 
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              <span>Find Venues</span>
            </>
          }
        </button>
      </form>
    </div>
  );
};

export default EventForm;
