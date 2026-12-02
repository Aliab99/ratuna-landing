import test from "node:test";
import assert from "node:assert/strict";
import {
  buildEarlyAccessMailto,
  isValidContact,
  validateEarlyAccessRequest,
} from "./early-access";

test("isValidContact accepts valid email and Iranian mobile numbers including Persian digits", () => {
  assert.equal(isValidContact("lawyer@ratuna.ir"), true);
  assert.equal(isValidContact("09123456789"), true);
  assert.equal(isValidContact("۰۹۱۲۳۴۵۶۷۸۹"), true);
  assert.equal(isValidContact("+989123456789"), true);
  assert.equal(isValidContact("invalid-contact"), false);
  assert.equal(isValidContact("09123"), false);
});

test("validateEarlyAccessRequest returns field errors when required fields are empty or invalid", () => {
  const result = validateEarlyAccessRequest({
    fullName: "ا",
    contact: "not-valid",
    role: "",
    note: "",
  });

  assert.equal(result.valid, false);
  if (!result.valid) {
    assert.ok(result.errors.fullName);
    assert.ok(result.errors.contact);
    assert.ok(result.errors.role);
  }
});

test("validateEarlyAccessRequest normalizes valid submission and builds mailto URL", () => {
  const result = validateEarlyAccessRequest({
    fullName: "  دکتر سهراب مرادی  ",
    contact: "  moradi@lawfirm.ir ",
    role: "وکیل پایه یک دادگستری",
    note: "پرونده‌های حقوقی و قراردادها",
  });

  assert.equal(result.valid, true);
  if (result.valid) {
    assert.equal(result.data.fullName, "دکتر سهراب مرادی");
    assert.equal(result.data.contact, "moradi@lawfirm.ir");
    const mailto = buildEarlyAccessMailto("access@ratuna.ir", result.data);
    assert.ok(mailto.startsWith("mailto:access@ratuna.ir?subject="));
    assert.ok(mailto.includes(encodeURIComponent("دکتر سهراب مرادی")));
  }
});
