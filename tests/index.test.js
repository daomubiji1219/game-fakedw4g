'use strict';

var page = require('../src/index.js');

describe('counter page', function () {
  test('createState returns zero count', function () {
    expect(page.createState()).toEqual({ count: 0 });
  });

  test('increment increases count by one', function () {
    var state = page.createState();
    expect(page.increment(state)).toBe(1);
    expect(page.increment(state)).toBe(2);
    expect(state.count).toBe(2);
  });

  test('reset sets count back to zero', function () {
    var state = { count: 5 };
    expect(page.reset(state)).toBe(0);
    expect(state.count).toBe(0);
  });

  test('getButtonLabel formats the count', function () {
    expect(page.getButtonLabel(0)).toBe('Count: 0');
    expect(page.getButtonLabel(7)).toBe('Count: 7');
  });

  test('getTitle returns the page title', function () {
    expect(page.getTitle()).toBe('Counter Demo');
  });

  test('renderHtml contains title and counter button', function () {
    var html = page.renderHtml(0);
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('<title>Counter Demo</title>');
    expect(html).toContain('<h1>Counter Demo</h1>');
    expect(html).toContain('id="counter-button"');
    expect(html).toContain('Count: 0');
  });

  test('renderHtml uses the provided initial count', function () {
    var html = page.renderHtml(3);
    expect(html).toContain('Count: 3');
    expect(html).toContain('var count = 3;');
  });

  test('renderHtml falls back to zero for invalid count', function () {
    var html = page.renderHtml('not-a-number');
    expect(html).toContain('Count: 0');
    expect(html).toContain('var count = 0;');
  });
});
