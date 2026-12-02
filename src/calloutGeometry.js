const degrees = radians => radians * 180 / Math.PI;

// Project the card's top midpoint rather than using its highest bounding-box corner.
export function projectCardCallout(matrix, width, height) {
  const project = (x, y) => {
    const w = matrix.m14 * x + matrix.m24 * y + matrix.m44;
    return {
      x: (matrix.m11 * x + matrix.m21 * y + matrix.m41) / w,
      y: (matrix.m12 * x + matrix.m22 * y + matrix.m42) / w
    };
  };
  const left = project(-width / 2, -height / 2);
  const right = project(width / 2, -height / 2);
  const points = [left, right, project(width / 2, height / 2), project(-width / 2, height / 2)];
  const minX = Math.min(...points.map(point => point.x));
  const minY = Math.min(...points.map(point => point.y));
  const anchor = project(0, -height / 2);
  return {
    x: anchor.x - minX,
    y: anchor.y - minY,
    width: Math.max(...points.map(point => point.x)) - minX,
    tilt: degrees(Math.atan2(right.y - left.y, right.x - left.x))
  };
}

export function calloutRotation(tilt, yaw, labelHeight) {
  // Compensate for the label's own perspective so its top edge matches the card.
  return tilt - degrees(Math.atan(labelHeight / 450 * Math.tan(yaw * Math.PI / 180)));
}
