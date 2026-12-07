require('dotenv-flow').config()

// additional jest matchers
// https://jest-extended.jestcommunity.dev/docs/matchers
const matchers = require('jest-extended')
expect.extend(matchers)

// custom jest matchers for asserting on DOM nodes
// https://www.npmjs.com/package/@testing-library/jest-dom
require('@testing-library/jest-dom')
// require('@testing-library/jest-dom/jest-globals')

// emotion matchers and snapshot serializer
const {
  matchers: matchersEmotion,
  createSerializer,
} = require('@emotion/jest')

expect.extend(matchersEmotion)
expect.addSnapshotSerializer(createSerializer())

// deal with ReferenceError: TransformStream is not defined
const { TextEncoder, TextDecoder } = require('node:util')
const { ReadableStream, TransformStream, WritableStream } = require('node:stream/web')

Object.assign(global, { TextEncoder, TextDecoder, ReadableStream, TransformStream, WritableStream })

afterEach(() => {
  jest.useRealTimers()
})
