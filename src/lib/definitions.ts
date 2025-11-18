export type Link = {
  id: string;
  title: string;
  description: string;
  url: string;
  clicks: number;
  createdAt: string;
};

export type AiInsight = {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: React.ElementType;
};
