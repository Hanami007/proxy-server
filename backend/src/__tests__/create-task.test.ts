import request from 'supertest';

// Mock prisma to avoid requiring a database during unit tests
jest.mock('../prisma', () => {
  const tasks: any[] = [];

  return {
    prisma: {
      task: {
        create: jest.fn(async ({ data }) => {
          const newTask = {
            id: `mock-${tasks.length + 1}`,
            ...data,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          tasks.unshift(newTask);
          return newTask;
        }),
        findMany: jest.fn(async () => tasks),
        delete: jest.fn(async ({ where }) => {
          const idx = tasks.findIndex((t) => t.id === where.id);
          if (idx === -1) throw { code: 'P2025' };
          tasks.splice(idx, 1);
          return {};
        }),
      },
      $disconnect: jest.fn(async () => {}),
    },
  };
});

import app from '../app';

describe('Task API - create and fetch (mocked DB)', () => {
  let createdId: string | null = null;

  afterAll(async () => {
    // nothing to clean up when using the mocked prisma
  });

  it('creates a task (POST /api/tasks)', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Test task from test', description: 'Created by test' })
      .expect(201);

    expect(res.body.data).toHaveProperty('id');
    expect(res.body.data.title).toBe('Test task from test');
    createdId = res.body.data.id;
  });

  it('returns tasks list containing created task (GET /api/tasks)', async () => {
    const res = await request(app).get('/api/tasks').expect(200);

    expect(res.body.data).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: createdId, title: 'Test task from test' }),
      ])
    );
  });
});
