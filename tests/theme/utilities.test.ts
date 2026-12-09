/**
 * tests/theme/utilities.test.ts
 * Covers shared class helpers and identity presentation utilities.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

import assert from "node:assert/strict";
import test from "node:test";
import { cn, transformChildrenToString } from "../../src/lib/cn.ts";
import { getInitials } from "../../src/lib/avatar.ts";
import React from "react";

// @terra-test-id styling.lib.cn.merge.behavior
test("class helper combines conditions and resolves conflicting Tailwind utilities", () => {
  assert.equal(cn("p-2 text-sm", { hidden: false }, "p-4"), "text-sm p-4");
  assert.equal(cn(["flex", { hidden: true }]), "hidden");
  assert.equal(cn(undefined, null, false, ""), "");
  assert.equal(cn("p-2", false, ["p-4", null]), "p-4");
});

// @terra-test-id styling.lib.cn.transform.behavior
// @terra-test-id styling.lib.cn.append-child-text.owner
// @terra-test-id styling.lib.cn.child-to-string.owner
test("React child text helper collects primitive descendants and skips non-text nodes", () => {
  assert.equal(
    transformChildrenToString(
      React.createElement(
        "span",
        null,
        "Hello ",
        42,
        React.createElement("b", null, "Terra"),
        React.createElement("i", null),
      ),
    ),
    "Hello 42Terra",
  );
  assert.equal(transformChildrenToString(["a", 2, null, false]), "a2");
});

// @terra-test-id styling.lib.cn.transform.zero-bigint
// @terra-test-id styling.lib.cn.child-to-string.zero-bigint
test("React child text helper retains top-level zeros and bigint children", () => {
  assert.equal(
    transformChildrenToString([
      0,
      9n,
      React.createElement("span", null, 0),
      React.createElement("b", null, 9n),
    ]),
    "099",
  );
});

// @terra-test-id styling.lib.avatar.get-initials.priority
test("identity initials prefer first name, then surname, display name, and email", () => {
  assert.equal(getInitials({ firstName: "  ada ", lastName: "Lovelace" }), "A");
  assert.equal(getInitials({ lastName: "Lovelace" }), "L");
  assert.equal(getInitials({ name: "Grace Hopper" }), "G");
  assert.equal(getInitials({ email: "compiler@example.com" }), "C");
  assert.equal(
    getInitials({ firstName: "  ", lastName: null, name: null, email: null }),
    "",
  );
});

// @terra-test-id styling.lib.avatar.get-initials.whitespace-fallback
test("identity initials skip blank preferred values before falling back", () => {
  assert.equal(getInitials({ firstName: "  ", lastName: " lovelace " }), "L");
  assert.equal(
    getInitials({ firstName: "", lastName: " ", name: " ada lovelace " }),
    "A",
  );
  assert.equal(
    getInitials({
      firstName: null,
      lastName: null,
      name: " ",
      email: "  ADA@example.com ",
    }),
    "A",
  );
});
