import React, { useEffect, useState } from 'react';

export interface Ticket {
  id: string;
  title: string;
  column: 'BACKLOG' | 'IN_PROGRESS' | 'REVIEW' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  assignee: string;
}

const COLUMNS: Ticket['column'][] = ['BACKLOG', 'IN_PROGRESS', 'REVIEW', 'DONE'];

export const KanbanBoard: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    fetch('http://localhost:4010/api/tickets')
      .then((r) => r.json())
      .then((d) => setTickets(d.tickets || []));

    const es = new EventSource('http://localhost:4010/api/events');
    es.addEventListener('ticket:created', (e: MessageEvent) => {
      const next: Ticket = JSON.parse(e.data);
      setTickets((prev) => [next, ...prev]);
    });
    return () => es.close();
  }, []);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
      {COLUMNS.map((col) => (
        <section key={col} style={{ background: '#0f172a', padding: 12, borderRadius: 12 }}>
          <h3>{col}</h3>
          {tickets.filter((t) => t.column === col).map((t) => (
            <article key={t.id} style={{ background: '#1e293b', padding: 10, borderRadius: 8, marginBottom: 8 }}>
              <strong>{t.id}</strong> — {t.title}
              <div style={{ fontSize: 12, opacity: 0.8 }}>{t.assignee} · {t.priority}</div>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
};
