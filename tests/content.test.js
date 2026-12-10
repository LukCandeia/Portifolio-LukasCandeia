import test from 'node:test';
import assert from 'node:assert/strict';
import { copy } from '../src/content.js';
import { uiCopy } from '../src/ui-copy.js';
import { projects } from '../src/projects.js';
import { FEATURED_COUNT, visibleProjects } from '../src/project-list.js';

test('os catálogos de tradução têm as mesmas chaves', () => {
  for (const catalog of [copy, uiCopy]) {
    assert.deepEqual(Object.keys(catalog.pt).sort(), Object.keys(catalog.en).sort());
  }
});

test('recolhida, a lista mostra só os destaques, começando pela API de contato', () => {
  const list = visibleProjects(projects);
  assert.equal(list.length, FEATURED_COUNT);
  assert.equal(list[0].id, 'contact-api');
});

test('expandida, a lista mostra todos os projetos e respeita o filtro', () => {
  assert.equal(visibleProjects(projects, { expanded: true }).length, projects.length);
  const backend = visibleProjects(projects, { expanded: true, filter: 'backend' });
  assert.ok(backend.length > 0);
  assert.ok(backend.every((project) => project.category === 'backend'));
});

test('cada experiência tem local, período, título e descrição', () => {
  for (const language of ['pt', 'en']) {
    assert.ok(copy[language].experience.every((item) => item.length === 4 && item.every(Boolean)));
  }
});
