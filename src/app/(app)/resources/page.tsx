import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const resources = [
  {
    title: 'Top 10 In-Demand Tech Skills for 2024',
    description: 'An article by TechCrunch outlining the most valuable skills in the current tech landscape.',
    url: '#',
    type: 'Article'
  },
  {
    title: 'Free Course: Intro to Machine Learning',
    description: 'A comprehensive beginner-friendly course from a top university, available for free.',
    url: '#',
    type: 'Course'
  },
  {
    title: 'How to Build a Winning Product Manager Portfolio',
    description: 'A detailed guide on showcasing your projects and skills to land a PM role.',
    url: '#',
    type: 'Guide'
  },
  {
    title: 'Webinar: The Future of AI in Software Development',
    description: 'Watch industry experts discuss the upcoming trends and changes in software engineering.',
    url: '#',
    type: 'Webinar'
  },
    {
    title: 'UI/UX Design Principles for Beginners',
    description: 'A foundational article covering key principles for creating beautiful and effective user interfaces.',
    url: '#',
    type: 'Article'
  },
  {
    title: 'Podcast: Career Pivots and How to Make Them',
    description: 'Listen to stories and advice from professionals who successfully transitioned into new careers.',
    url: '#',
    type: 'Podcast'
  },
];

export default function ResourcesPage() {
  return (
    <div className="animate-in fade-in-50">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Curated Resources</h1>
        <p className="text-muted-foreground">Hand-picked articles, courses, and guides to help you on your career journey.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg leading-snug">{resource.title}</CardTitle>
                <div className="flex-shrink-0 text-primary">
                    <BookOpen />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground text-sm">{resource.description}</p>
            </CardContent>
            <div className="p-6 pt-0">
                <Link href={resource.url} target="_blank" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    Read More
                    <ExternalLink size={14} />
                </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
