import {
  createTask,
  listTasks,
  updateStatus,
  findTask,
} from '../src/services/tasks.service';
import { db } from '../src/db/client';

describe('tasks service', () => {
  beforeEach(() => {
    db.reset();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('creates a task', () => {
    const t = createTask({
      title: 'Wire up auth',
      description: '',
      status: 'todo',
      assigneeId: null,
      projectId: 1,
      dueDate: null,
    });
    expect(t.id).toBe(1);
    expect(t.title).toBe('Wire up auth');
  });

  it('lists tasks for a project', () => {
    createTask({ title: 'A', description: '', status: 'todo', assigneeId: null, projectId: 1, dueDate: null });
    createTask({ title: 'B', description: '', status: 'todo', assigneeId: null, projectId: 2, dueDate: null });
    expect(listTasks(1)).toHaveLength(1);
    expect(listTasks(2)).toHaveLength(1);
  });

  it('returns empty list for unknown project', () => {
    expect(listTasks(999)).toEqual([]);
  });

  it('updates status', () => {
    const t = createTask({ title: 'C', description: '', status: 'todo', assigneeId: null, projectId: 1, dueDate: null });
    const updated = updateStatus(t.id, 'doing');
    expect(updated.status).toBe('doing');
  });

  it('throws on updateStatus when not found', () => {
    expect(() => updateStatus(999, 'doing')).toThrow('not found');
  });

  it('finds tasks by id', () => {
    const t = createTask({ title: 'D', description: '', status: 'todo', assigneeId: null, projectId: 1, dueDate: null });
    expect(findTask(t.id)).toBeDefined();
    expect(findTask(999)).toBeUndefined();
  });

  // The save fires after a random 50-250 ms. Fake timers move the clock past
  // the longest delay, so the result never depends on real time.
  it('auto-saves a task within budget', () => {
    jest.useFakeTimers();
    const t = createTask({ title: 'E', description: '', status: 'todo', assigneeId: null, projectId: 1, dueDate: null });

    setTimeout(() => {
      updateStatus(t.id, 'doing');
    }, 50 + Math.random() * 200);

    expect(findTask(t.id)?.status).toBe('todo');
    jest.advanceTimersByTime(250);
    expect(findTask(t.id)?.status).toBe('doing');
  });
});
