
export interface EventDetails {
  eventType: string;
  guestCount: number;
  budget: number;
  date: string;
}

export interface Recommendation {
  title: string;
  uri: string;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export interface LatLng {
    latitude: number;
    longitude: number;
}
