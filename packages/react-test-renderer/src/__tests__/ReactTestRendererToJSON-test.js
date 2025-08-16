'use strict';

let React;
let TestRenderer;
let act;

describe('toJSON on React 19', () => {
  beforeEach(() => {
    jest.resetModules();
    React = require('react');
    TestRenderer = require('react-test-renderer');
    act = require('internal-test-utils').act;
  });

  it('toJSON should not be null for a simple div', async () => {
    let tr;
    await act(async () => {
      tr = TestRenderer.create(React.createElement('div', null));
    });
    expect(tr.toJSON()).not.toBeNull();
  });
});
