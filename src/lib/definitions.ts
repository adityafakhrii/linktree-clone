import { FieldValue } from 'firebase/firestore';

export type Link = {
  id: string;
  title: string;
  description: string;
  url: string;
  clicks: number;
  position: number;
  createdAt: string | FieldValue;
  updatedAt: string | FieldValue;
};

export type AiInsight = {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: React.ElementType;
};

export type Theme = {
  primaryColor: string;
  backgroundColor: string;
  fontFamily: string;
};
