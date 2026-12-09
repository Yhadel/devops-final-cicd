const request = require('supertest');
const app = require('../index');

describe('Pruebas de la aplicación DevOps CI/CD', () => {
  test('GET / debe responder con la página HTML de Hola Mundo', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('¡Hola Mundo!');
    expect(res.text).toContain('Yhadel López');
  });

  test('GET /api/status debe devolver el mensaje JSON', async () => {
    const res = await request(app).get('/api/status');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ mensaje: 'Hola Mundo desde DevOps CI/CD' });
  });
});