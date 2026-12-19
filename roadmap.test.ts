import assert from 'node:assert/strict';
import test from 'node:test';
import { dsaRoadmap, examplesRoadmap, systemDesignRoadmap, type RoadmapItem } from './src/data/roadmap';
import { topicContent } from './src/data/topicContent';
import { topicVideoLinks } from './src/data/topicVideoLinks';

test('each published lesson has exactly one selectable entry', () => {
  const ids = new Set<string>();
  const lessons = new Set<string>();
  function visit(item: RoadmapItem) {
    assert(!ids.has(item.id), 'Duplicate roadmap ID: ' + item.id);
    ids.add(item.id);
    if (item.isComingSoon) return;
    if (item.children?.length) {
      item.children.forEach(visit);
      return;
    }
    const lesson = topicContent[item.id];
    assert(lesson?.title.trim() && lesson.description.trim(), 'Missing lesson: ' + item.id);
    lessons.add(item.id);
  }
  [dsaRoadmap, systemDesignRoadmap, examplesRoadmap].forEach(visit);
  assert.deepEqual(lessons, new Set(Object.keys(topicContent)));
});

test('videos point to known topics and use HTTPS', () => {
  for (const [id, url] of Object.entries(topicVideoLinks)) {
    assert(Object.hasOwn(topicContent, id), 'Unknown topic: ' + id);
    assert.equal(new URL(url).protocol, 'https:', id);
  }
});
