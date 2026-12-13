import test from 'node:test';
import assert from 'node:assert/strict';
import { TicketService } from '../src/tickets.service.mjs';

test('TicketService creates and moves tickets across Kanban columns', () => {
  const svc = new TicketService();
  const created = svc.create({ title: 'Connecter WebSockets temps réel', priority: 'HIGH', assignee: 'Akram' });
  assert.equal(created.column, 'BACKLOG');
  const moved = svc.move(created.id, 'DONE');
  assert.equal(moved.column, 'DONE');
});
