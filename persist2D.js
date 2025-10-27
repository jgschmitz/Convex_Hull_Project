// 1) build hull (your lib)
const hull = computeConvexHull(points).map(p => [p.x, p.y]);
if (hull[0][0] !== hull.at(-1)[0] || hull[0][1] !== hull.at(-1)[1]) hull.push(hull[0]);

// 2) store
await db.collection("regions").insertOne({
  _id: "r123",
  owner: "device-42",
  polygon: { type: "Polygon", coordinates: [hull] },
  vertexCount: hull.length - 1, // closed ring
  updatedAt: new Date()
});

// 3) index
await db.collection("regions").createIndex({ polygon: "2dsphere" });
await db.collection("events").createIndex({ location: "2dsphere" });
