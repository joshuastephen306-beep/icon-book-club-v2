export interface Applicant {
  id: string;
  created_at: string;
  name: string;
  email: string;
  status: string; // 'Pending' | 'Approved' | 'Scheduled' | 'Declined'
  book_title: string;
  genre: string;
  synopsis: string;
}

export interface Event {
  id: string;
  created_at: string;
  status: string; // 'scheduled' | 'draft' | 'ongoing' | 'completed'
  book_title: string;
  author_name: string;
  title: string;
  description: string;
  event_date: string; // YYYY-MM-DD
}

export interface Newsletter {
  id: string;
  created_at: string;
  email: string;
}

export interface NewsletterSubscriber {
  id: string;
  created_at: string;
  email: string;
}
