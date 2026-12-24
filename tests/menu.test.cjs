const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const script = readFileSync(join(__dirname, '..', 'script.js'), 'utf8');

function startMenu() {
  const handlers = {};
  const closeOutside = { closest: () => null };
  const link = {};
  const section = { collapsed: false };
  const menu = { hidden: true, contains: (element) => element === link };
  function button(expanded) {
    return {
      expanded,
      addEventListener(event, listener) { this[event] = listener; },
      getAttribute(name) {
        assert.equal(name, 'aria-expanded');
        return String(this.expanded);
      },
      setAttribute(name, value) {
        assert.equal(name, 'aria-expanded');
        this.expanded = value === 'true';
      },
    };
  }
  const menuButton = button(false);
  const header = button(true);
  header.nextElementSibling = { classList: { toggle(name, value) {
    assert.equal(name, 'is-collapsed');
    section.collapsed = value;
  } } };
  const document = {
    activeElement: closeOutside,
    querySelector(selector) {
      return { '#menuButton': menuButton, '#dropdownMenu': menu }[selector];
    },
    querySelectorAll(selector) {
      assert.equal(selector, '.column-header');
      return [header];
    },
    addEventListener(event, listener) { handlers[event] = listener; },
  };
  menuButton.focus = () => { document.activeElement = menuButton; };
  runInNewContext(script, { document });
  return {
    document, menu, menuButton, link, header, section, closeOutside,
    pressEscape: () => handlers.keydown({ key: 'Escape' }),
    clickOutside: () => handlers.click({ target: closeOutside }),
  };
}

test('toggle and outside click keep visibility and aria-expanded in sync', () => {
  const { menu, menuButton, clickOutside } = startMenu();
  assert.equal(menu.hidden, true);
  menuButton.click();
  assert.equal(menu.hidden, false);
  assert.equal(menuButton.expanded, true);
  clickOutside();
  assert.equal(menu.hidden, true);
  assert.equal(menuButton.expanded, false);
});

test('Escape returns focus when it closes the menu from within', () => {
  const { document, menu, menuButton, link, pressEscape } = startMenu();
  menuButton.click();
  document.activeElement = link;
  pressEscape();
  assert.equal(menu.hidden, true);
  assert.equal(menuButton.expanded, false);
  assert.equal(document.activeElement, menuButton);
});

test('Escape leaves focus on an element outside the menu', () => {
  const { document, menu, menuButton, closeOutside, pressEscape } = startMenu();
  pressEscape();
  assert.equal(document.activeElement, closeOutside);
  menuButton.click();
  pressEscape();
  assert.equal(menu.hidden, true);
  assert.equal(document.activeElement, closeOutside);
});

test('section button collapses and expands its content', () => {
  const { header, section } = startMenu();
  header.click();
  assert.equal(header.expanded, false);
  assert.equal(section.collapsed, true);
  header.click();
  assert.equal(header.expanded, true);
  assert.equal(section.collapsed, false);
});
