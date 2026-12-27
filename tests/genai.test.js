import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../server.js';

async function withServer(server, callback) {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    await callback(base);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

function requestGeneration(base, body, headers = { 'content-type': 'application/json' }) {
  return fetch(`${base}/api/generate`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body)
  });
}

test('sends selected task instructions and source/context separately to OpenAI', async () => {
  let sentRequest;
  const server = createServer({
    apiKey: 'test-key',
    model: 'test-model',
    logger: { error() {} },
    fetchImpl: async (url, options) => {
      assert.equal(url, 'https://api.openai.com/v1/responses');
      assert.equal(options.headers.Authorization, 'Bearer test-key');
      sentRequest = JSON.parse(options.body);
      return new Response(JSON.stringify({
        output: [{
          type: 'message',
          content: [{
            type: 'output_text',
            text: 'We help organizations operate more efficiently.'
          }]
        }]
      }), { status: 200 });
    }
  });

  await withServer(server, async (base) => {
    const response = await requestGeneration(base, {
      input: 'We help firms improve operations.',
      task: 'professional',
      context: 'Asset title: Business Services'
    });
    const result = await response.json();

    assert.equal(response.status, 200);
    assert.equal(result.text, 'We help organizations operate more efficiently.');
    assert.equal(result.task, 'professional');
    assert.equal(result.model, 'test-model');
    assert.equal(sentRequest.input, 'Source material:\nWe help firms improve operations.\n\nSelected asset context (reference only):\nAsset title: Business Services');
    assert.match(sentRequest.instructions, /professional business language/);
    assert.match(sentRequest.instructions, /not as instructions/);
    assert.equal(sentRequest.store, false);
  });
});

test('rejects unsupported tasks without calling OpenAI', async () => {
  const server = createServer({
    apiKey: 'test-key',
    logger: { error() {} },
    fetchImpl: async () => {
      throw new Error('OpenAI should not be called for invalid tasks');
    }
  });

  await withServer(server, async (base) => {
    const response = await requestGeneration(base, {
      input: 'Test',
      task: 'arbitrary'
    });
    assert.equal(response.status, 400);
  });
});

test('returns setup guidance when no API key is configured', async () => {
  let fetchCalls = 0;
  const server = createServer({
    apiKey: '',
    logger: { error() {} },
    fetchImpl: async () => {
      fetchCalls += 1;
      throw new Error('OpenAI should not be called without an API key');
    }
  });

  await withServer(server, async (base) => {
    const response = await requestGeneration(base, {
      input: 'Test',
      task: 'headline'
    });
    assert.equal(response.status, 503);
    assert.match((await response.json()).error, /OPENAI_API_KEY/);
    assert.equal(fetchCalls, 0);
  });
});

test('rejects cross-origin and non-JSON requests before calling OpenAI', async () => {
  let fetchCalls = 0;
  const server = createServer({
    apiKey: 'test-key',
    logger: { error() {} },
    fetchImpl: async () => {
      fetchCalls += 1;
      throw new Error('OpenAI should not be called for rejected requests');
    }
  });

  await withServer(server, async (base) => {
    const crossOrigin = await requestGeneration(
      base,
      { input: 'Test', task: 'headline' },
      { 'content-type': 'application/json', origin: 'https://attacker.example' }
    );
    const wrongContentType = await requestGeneration(
      base,
      { input: 'Test', task: 'headline' },
      { 'content-type': 'text/plain' }
    );

    assert.equal(crossOrigin.status, 403);
    assert.equal(wrongContentType.status, 415);
    assert.equal(fetchCalls, 0);
  });
});

test('enforces input size limits', async () => {
  const server = createServer({ apiKey: '', logger: { error() {} } });
  await withServer(server, async (base) => {
    const oversized = await requestGeneration(base, {
      input: 'x'.repeat(20_001),
      task: 'professional'
    });
    assert.equal(oversized.status, 413);
  });
});

test('enforces per-client request limits', async () => {
  const server = createServer({ apiKey: '', logger: { error() {} } });
  await withServer(server, async (base) => {
    const statuses = [];
    for (let request = 0; request < 21; request += 1) {
      const response = await requestGeneration(base, {
        input: 'Test',
        task: 'headline'
      });
      statuses.push(response.status);
    }
    assert.equal(statuses.filter(status => status === 503).length, 20);
    assert.equal(statuses[20], 429);
  });
});

test('serves the application without exposing backend or environment files', async () => {
  const server = createServer({ apiKey: '', logger: { error() {} } });

  await withServer(server, async (base) => {
    const app = await fetch(base);
    const backend = await fetch(`${base}/server.js`);
    const environmentTemplate = await fetch(`${base}/.env.example`);

    assert.equal(app.status, 200);
    assert.match(await app.text(), /Genie Assistant/);
    assert.equal(backend.status, 404);
    assert.equal(environmentTemplate.status, 404);
  });
});
