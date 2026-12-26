import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ask, buildPassages } from '../lib/ask.ts';
import * as content from '../lib/content.ts';

const passages = buildPassages(content);

test('answers come verbatim from a site passage, with one cited sentence', () => {
  for (const question of ['Has he worked with Laravel?', 'What did he own on the POS project?', 'Can I hire him directly?', 'What is his rate?', 'Where is he based?', 'Did he work at Voho?', 'Does he do RAG?', 'websockets']) {
    const answer = ask(question, passages);
    assert.ok(answer, question);
    assert.equal(answer.sentences.filter((s) => s.cited).length, 1, question);
    assert.equal(answer.sentences.map((s) => s.text).join(' '), answer.passage.text, question);
    console.log(question, '=>', answer.sentences.find((s) => s.cited).text, answer.passage.href);
  }
});

test('questions land on the passage that supports them', () => {
  assert.match(ask('Has he worked with Laravel?', passages).sentences.find((s) => s.cited).text, /Laravel/);
  assert.equal(ask('What did he own on the POS project?', passages).passage.href, '/case-studies/pos-saas-reporting/');
  assert.match(ask('Can I hire him directly?', passages).passage.text, /hire Sheraz directly/);
  assert.match(ask('How much does he cost?', passages).passage.text, /budget/);
  assert.match(ask('Is he open to full-time roles?', passages).passage.text, /full-time remote/);
  assert.match(ask('Has he led a team?', passages).passage.text, /leads the engineering team/i);
  assert.match(ask('What degree does he have?', passages).passage.text, /Computer Science/);
  assert.match(ask('Has he used Twilio?', passages).passage.text, /Twilio/);
  assert.match(ask('Did he work at Voho?', passages).passage.text, /Voho Ltd/);
});

test('abstains when the site does not cover the question', () => {
  for (const question of ['Does he know COBOL?', 'Can he build Salesforce plugins?', 'What is the weather?', '', '???', 'the and of']) {
    assert.equal(ask(question, passages), null, question);
  }
});
