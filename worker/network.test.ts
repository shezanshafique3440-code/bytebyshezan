import assert from "node:assert/strict";
import { test } from "node:test";
import { toNetwork } from "./network.ts";

test("addresses in one IPv6 /64 count as one visitor", () => {
  assert.equal(toNetwork("2001:db8:1:2:aaaa::1"), "2001:db8:1:2");
  assert.equal(toNetwork("2001:0DB8:0001:0002:ffff:0:0:9"), "2001:db8:1:2");
  assert.equal(toNetwork("2001:db8::1"), "2001:db8:0:0");
  assert.equal(toNetwork("::1"), "0:0:0:0");
});

test("an IPv4 address is used whole", () => {
  assert.equal(toNetwork("203.0.113.7"), "203.0.113.7");
});
