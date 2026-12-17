const test = require('node:test');
const assert = require('node:assert/strict');
const svc = require('./orderService');

test('calculateTotalPrice / p returns discounted total for member', () => {
  const fn = svc.calculateTotalPrice || svc.p;
  assert.equal(fn(2, 50000, true), 90000);
  assert.equal(fn(0, 50000, false), 0);
});

test('isActiveAdmin / chk validates active admin user', () => {
  const fn = svc.isActiveAdmin || svc.chk;
  assert.equal(fn({ role: 'admin', active: true }), true);
  assert.equal(fn(null), false);
});

test('formatRupiah / fmt formats currency string', () => {
  const fn = svc.formatRupiah || svc.fmt;
  assert.match(fn(50000), /^Rp 50/);
});
