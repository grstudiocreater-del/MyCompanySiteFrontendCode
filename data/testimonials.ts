export type Testimonial = {
  id: string;
  clientName: string;
  designation: string;
  company: string;
  relatedProject: string;
  quote: string;
  avatarUrl?: string;
  videoUrl?: string;
};

/**
 * Genuine, client-authorized testimonials only.
 * Leave empty until authorized client feedback is available.
 */
export const testimonials: Testimonial[] = [];
