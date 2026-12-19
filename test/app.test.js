const assert = require('node:assert/strict');
const test = require('node:test');
const http = require('node:http');
const app = require('../app');

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const server = app.listen(0, () => {
      const port = server.address().port;
      const payload = body === undefined ? undefined : JSON.stringify(body);
      const req = http.request({ port, path, method, headers: payload ? { 'Content-Type': 'application/json' } : {} }, (res) => {
        let responseBody = '';
        res.on('data', (chunk) => { responseBody += chunk; });
        res.on('end', () => {
          server.close();
          resolve({ status: res.statusCode, body: responseBody ? JSON.parse(responseBody) : null });
        });
      });
      req.on('error', (error) => { server.close(); reject(error); });
      if (payload) req.write(payload);
      req.end();
    });
  });
}

test('GET /todos/:id returns one todo', async () => {
  const response = await request('GET', '/todos/1');
  assert.equal(response.status, 200);
  assert.equal(response.body.id, 1);
});

test('POST /todos requires task', async () => {
  const response = await request('POST', '/todos', {});
  assert.equal(response.status, 400);
});

test('GET /todos/active excludes completed todos', async () => {
  const response = await request('GET', '/todos/active');
  assert.equal(response.status, 200);
  assert.ok(response.body.every((todo) => todo.completed === false));
});
