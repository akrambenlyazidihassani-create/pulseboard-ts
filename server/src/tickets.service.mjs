import crypto from 'node:crypto';

export const COLUMNS = ['BACKLOG', 'IN_PROGRESS', 'REVIEW', 'DONE'];

export class TicketService {
  constructor() {
    this.tickets = [
      { id: 'PB-101', title: 'Setup CI/CD pipeline Docker + GitHub Actions', column: 'DONE', priority: 'HIGH', assignee: 'Akram' },
      { id: 'PB-102', title: 'Implémenter authentification JWT + Refresh Token', column: 'IN_PROGRESS', priority: 'HIGH', assignee: 'Akram' },
      { id: 'PB-103', title: 'Synchronisation Kanban temps réel', column: 'REVIEW', priority: 'MEDIUM', assignee: 'Équipe Tech' },
    ];
  }

  list(column) {
    return column ? this.tickets.filter((t) => t.column === column) : [...this.tickets];
  }

  create({ title, priority = 'MEDIUM', assignee = 'Unassigned' }) {
    if (!title || !title.trim()) throw new Error('Title is required');
    const ticket = {
      id: `PB-${crypto.randomInt(200, 999)}`,
      title: title.trim(),
      column: 'BACKLOG',
      priority,
      assignee,
      createdAt: new Date().toISOString(),
    };
    this.tickets.unshift(ticket);
    return ticket;
  }

  move(id, nextColumn) {
    if (!COLUMNS.includes(nextColumn)) throw new Error(`Invalid column: ${nextColumn}`);
    const t = this.tickets.find((x) => x.id === id);
    if (!t) throw new Error(`Ticket not found: ${id}`);
    t.column = nextColumn;
    return t;
  }
}
