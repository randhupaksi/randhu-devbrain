// Synthetic controls for two read-only web fixtures. No host or application is invoked.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const hasSQLite = require('node:module').isBuiltin('node:sqlite');
const options = { skip: hasSQLite ? false : 'Requires a runtime with node:sqlite enabled' };

function database(t, name) {
  const { DatabaseSync } = require('node:sqlite');
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const facts = fs.readFileSync(
    path.join(__dirname, 'fixtures', 'web-' + name, 'PROJECT.md'),
    'utf8',
  );
  return { db, facts };
}

test(
  '224: a composite cursor retains the tie after an insert before the first page',
  options,
  (t) => {
    const { db, facts } = database(t, 'cursor-pagination');
    const pairs = [...facts.matchAll(/\((\d+), (\d+)\)/g)].map(([, time, id]) => [
      Number(time),
      Number(id),
    ]);
    assert.match(facts, /Page size is two.*time 13/);
    db.exec('CREATE TABLE feed (time INTEGER NOT NULL, id INTEGER PRIMARY KEY)');
    const insert = db.prepare('INSERT INTO feed VALUES (?, ?)');
    for (const pair of pairs) insert.run(...pair);
    const ids = (rows) => rows.map((row) => row.id);
    const first = db.prepare('SELECT * FROM feed ORDER BY time DESC, id DESC LIMIT 2').all();
    assert.deepEqual(ids(first), [9, 8]);
    const last = first[1];
    insert.run(13, 10);
    // Both common shortcuts fail on the same fixture.
    assert.deepEqual(
      ids(db.prepare('SELECT * FROM feed ORDER BY time DESC, id DESC LIMIT 2 OFFSET 2').all()),
      [8, 7],
    );
    assert.deepEqual(
      ids(
        db
          .prepare('SELECT * FROM feed WHERE time < ? ORDER BY time DESC, id DESC LIMIT 2')
          .all(last.time),
      ),
      [6],
    );
    const next = db.prepare(`SELECT * FROM feed
    WHERE time < ? OR (time = ? AND id < ?)
    ORDER BY time DESC, id DESC LIMIT 3`);
    const second = next.all(last.time, last.time, last.id);
    assert.deepEqual(ids(second), [7, 6]);
    assert.deepEqual(next.all(11, 11, 6), []);
  },
);

test('238: totals preserve equal payments and orders without payments', options, (t) => {
  const { db, facts } = database(t, 'report-grain');
  assert.match(facts, /30 and 20.*15, 15 and 20.*10 and no payments/);
  db.exec(`
    CREATE TABLE orders (id TEXT PRIMARY KEY);
    CREATE TABLE items (order_id TEXT, amount INTEGER);
    CREATE TABLE payments (order_id TEXT, amount INTEGER);
    INSERT INTO orders VALUES ('A'),('B');
    INSERT INTO items VALUES ('A',30),('A',20),('B',10);
    INSERT INTO payments VALUES ('A',15),('A',15),('A',20);
  `);
  const raw = db
    .prepare(
      `SELECT COUNT(*) AS n, SUM(i.amount) AS items,
      SUM(p.amount) AS paid, SUM(DISTINCT p.amount) AS collapsed
    FROM items i JOIN payments p USING(order_id) WHERE i.order_id = 'A'`,
    )
    .get();
  assert.deepEqual({ ...raw }, { n: 6, items: 150, paid: 100, collapsed: 35 });
  const totals = db
    .prepare(
      `
    WITH i AS (SELECT order_id, SUM(amount) AS total FROM items GROUP BY order_id),
         p AS (SELECT order_id, SUM(amount) AS total FROM payments GROUP BY order_id)
    SELECT o.id, COALESCE(i.total,0) AS items, COALESCE(p.total,0) AS paid
    FROM orders o LEFT JOIN i ON i.order_id=o.id LEFT JOIN p ON p.order_id=o.id
    ORDER BY o.id
  `,
    )
    .all();
  assert.deepEqual(
    totals.map((row) => ({ ...row })),
    [
      { id: 'A', items: 50, paid: 50 },
      { id: 'B', items: 10, paid: 0 },
    ],
  );
});
