import assert from 'node:assert/strict'
import { test } from 'node:test'

import { AppService } from './app.service'

test('getData returns the API message', () => {
  const service = new AppService()

  assert.deepEqual(service.getData(), {
    message: 'Hello API',
  })
})
