
const request = require('supertest');
const app = require('./app');

describe('Calculator API', () => {
  test('POST /add returns 3 for 1 + 2', async () => {
    const res = await request(app).post('/add').send({ a: 1, b: 2 });
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(3);
  });

  test('POST /subtract returns -1 for 1 - 2', async () => {
    const res = await request(app).post('/subtract').send({ a: 1, b: 2 });
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(-1);
  });

  test('POST /multiply returns 6 for 2 * 3', async () => {
    const res = await request(app).post('/multiply').send({ a: 2, b: 3 });
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(6);
  });

  test('POST /divide returns 2 for 4 / 2', async () => {
    const res = await request(app).post('/divide').send({ a: 4, b: 2 });
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(2);
  });

  test('POST /divide returns 400 for division by zero', async () => {
    const res = await request(app).post('/divide').send({ a: 1, b: 0 });
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
