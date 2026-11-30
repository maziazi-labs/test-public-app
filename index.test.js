const test = require("node:test");
const assert = require("node:assert");
const { hello } = require("./index");

test("hello greets by name", () => {
  assert.strictEqual(hello("world"), "hello world");
});
