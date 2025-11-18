import type { AiInsight, Link } from '@/lib/definitions';
import { BarChart3, Sparkles, TrendingUp } from 'lucide-react';

export const mockLinks: Link[] = [
  {
    id: '1',
    title: 'My Online Store',
    description: 'Check out my new products!',
    url: 'https://shopee.co.id/mystore',
    clicks: 1204,
    createdAt: '2023-10-26T10:00:00Z',
  },
  {
    id: '2',
    title: 'Latest YouTube Video',
    description: 'Unboxing the newest gadget.',
    url: 'https://youtube.com/watch?v=12345',
    clicks: 876,
    createdAt: '2023-10-25T14:30:00Z',
  },
  {
    id: '3',
    title: 'Follow me on Instagram',
    description: 'Daily updates and stories.',
    url: 'https://instagram.com/myprofile',
    clicks: 532,
    createdAt: '2023-10-24T09:00:00Z',
  },
  {
    id: '4',
    title: 'My Portfolio Website',
    description: 'See my latest work.',
    url: 'https://myportfolio.com',
    clicks: 210,
    createdAt: '2023-10-23T18:00:00Z',
  },
];

export const mockInsights: AiInsight[] = [
  {
    id: '1',
    title: 'Link Order Optimized',
    description:
      'We\'ve reordered your links based on recent click activity to improve engagement. "My Online Store" is now at the top.',
    date: '2023-10-27',
    icon: Sparkles,
  },
  {
    id: '2',
    title: 'Weekly Performance Report',
    description:
      'You received 2,822 total clicks this week, a 15% increase from last week. Your top-performing link was "My Online Store".',
    date: '2023-10-26',
    icon: BarChart3,
  },
  {
    id: '3',
    title: 'Trending Link Detected',
    description:
      'Your "Latest YouTube Video" link is getting a lot of attention. Consider moving it higher for more visibility.',
    date: '2023-10-25',
    icon: TrendingUp,
  },
];
