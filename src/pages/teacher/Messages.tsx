import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { DataList, Column } from '@/components/ui/data-list';
import {
  MessageSquare,
  Send,
  Mail,
  Calendar
} from 'lucide-react';

interface Message {
  id: string;
  from: string;
  subject: string;
  preview: string;
  date: string;
  unread: boolean;
}

const messages: Message[] = [
  { id: '1', from: 'Mariama Diop', subject: 'Question sur le devoir', preview: 'Madame, j\'ai une question sur l\'exercice 5...', date: '10/02/2025', unread: true },
  { id: '2', from: 'Ibrahima Ndiaye', subject: 'Rendez-vous', preview: 'Est-il possible de vous rencontrer...', date: '09/02/2025', unread: true },
  { id: '3', from: 'Fatou Barry', subject: 'Merci beaucoup', preview: 'Merci pour votre aide avec le chapitre...', date: '08/02/2025', unread: false },
  { id: '4', from: 'Mamadou Sy', subject: 'Absence', preview: 'Mon fils sera absent demain...', date: '07/02/2025', unread: false },
  { id: '5', from: 'Aïssatou Ndiaye', subject: 'Résultat examen', preview: 'Je voulais savoir mon résultat...', date: '06/02/2025', unread: false },
];

export default function TeacherMessages() {
  const columns: Column<Message>[] = [
    {
      key: 'from',
      label: 'De',
      sortable: true,
      render: (message) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {message.from.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className={`font-medium ${message.unread ? '' : 'text-muted-foreground'}`}>{message.from}</p>
            <p className="text-xs text-muted-foreground truncate max-w-[200px]">{message.subject}</p>
          </div>
        </div>
      )
    },
    {
      key: 'subject',
      label: 'Sujet',
      render: (message) => (
        <span className={`text-sm ${message.unread ? 'font-medium' : 'text-muted-foreground'}`}>
          {message.subject}
        </span>
      )
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (message) => (
        <span className="flex items-center gap-1 text-sm">
          <Calendar className="h-3 w-3" />
          {message.date}
        </span>
      )
    },
    {
      key: 'unread',
      label: '',
      render: (message) => (
        message.unread ? <Badge variant="default">Nouveau</Badge> : null
      )
    },
  ];

  const filterOptions = [
    {
      key: 'unread',
      label: 'Statut',
      options: [
        { value: 'true', label: 'Non lu' },
        { value: 'false', label: 'Lu' },
      ]
    }
  ];

  const gridItem = (message: Message) => (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            {message.from.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className={`font-semibold truncate ${message.unread ? '' : 'text-muted-foreground'}`}>
              {message.from}
            </h3>
            {message.unread && <Badge variant="default">Nouveau</Badge>}
          </div>
          <p className={`text-sm truncate ${message.unread ? '' : 'text-muted-foreground'}`}>
            {message.subject}
          </p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2">{message.preview}</p>
      <div className="flex items-center justify-between pt-2">
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {message.date}
        </span>
        <Button variant="outline" size="sm" className="gap-1">
          <Mail className="h-3 w-3" />
          Répondre
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Messagerie</h1>
          <p className="text-muted-foreground">
            Communiquez avec les parents et élèves
          </p>
        </div>
        <Button className="gap-2">
          <Send className="h-4 w-4" />
          Nouveau Message
        </Button>
      </div>

      <DataList
        data={messages}
        columns={columns}
        searchKey="from"
        searchPlaceholder="Rechercher un message..."
        filterOptions={filterOptions}
        defaultView="list"
        gridItem={gridItem}
        emptyMessage="Aucun message trouvé"
        itemsPerPage={5}
      />
    </div>
  );
}
