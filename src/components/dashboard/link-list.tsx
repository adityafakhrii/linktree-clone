import type { Link } from '@/lib/definitions';
import { Card, CardContent } from '@/components/ui/card';
import LinkListItem from './link-list-item';

interface LinkListProps {
  links: Link[];
  onUpdateLink: (link: Link) => void;
  onDeleteLink: (linkId: string) => void;
}

export default function LinkList({
  links,
  onUpdateLink,
  onDeleteLink,
}: LinkListProps) {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {links.map((link) => (
            <LinkListItem
              key={link.id}
              link={link}
              onUpdate={onUpdateLink}
              onDelete={onDeleteLink}
            />
          ))}
          {links.length === 0 && (
            <div className="p-6 text-center text-muted-foreground">
              No links yet. Add one to get started!
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
