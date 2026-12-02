import test from 'node:test';
import assert from 'node:assert/strict';
import { projectCardCallout, calloutRotation } from '../src/calloutGeometry.js';

const matrix = yaw => {
  const angle = yaw * Math.PI / 180;
  return { m11: 1.95 * Math.cos(angle), m21: 0, m41: 0, m12: 0, m22: 1.95, m42: 0, m14: Math.sin(angle) / 450, m24: 0, m44: 1 };
};
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 0.00001, `${actual} != ${expected}`);

test('callouts attach to the projected top midpoint and mirror the gallery curvature', () => {
  const left = projectCardCallout(matrix(40), 180, 250);
  const right = projectCardCallout(matrix(-40), 180, 250);
  close(left.width, right.width);
  close(left.x + right.x, left.width);
  close(left.y, right.y);
  close(left.tilt, -right.tilt);
  assert.ok(left.tilt > 10 && left.tilt < 15);
  assert.ok(left.y > 20, 'midpoint is below the nearest top corner, not above the bounding box');
  assert.ok(left.x > left.width / 2, 'perspective midpoint is not the bounding-box center');
});

test('label perspective and tilt reproduce the card edge angle without distorting flat cards', () => {
  for (const yaw of [-40, -21, -5, 0, 5, 21, 40]) {
    const pose = projectCardCallout(matrix(yaw), 180, 250);
    const intrinsic = Math.atan(38 / 450 * Math.tan(yaw * Math.PI / 180)) * 180 / Math.PI;
    close(calloutRotation(pose.tilt, yaw, 38) + intrinsic, pose.tilt);
  }
  const flat = projectCardCallout(matrix(0), 180, 250);
  close(flat.y, 0);
  close(flat.x, flat.width / 2);
  close(flat.tilt, 0);
  close(calloutRotation(0, 0, 38), 0);
});
