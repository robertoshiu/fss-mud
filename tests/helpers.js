// 測試工具：建立世界、記憶體連線、快速建角。

import { createWorld } from '../core/index.js';
import { Session } from '../core/session.js';
import { MemoryStorage } from '../core/storage-memory.js';
import { strip } from '../core/text.js';

export function makeWorld(opts = {}) {
  const logs = [];
  const w = createWorld({
    storage: opts.storage || new MemoryStorage(),
    seed: opts.seed ?? 42,
    config: { cometEveryMin: 0, ceremonySec: 30, ...(opts.config || {}) },
    content: opts.content,
    edition: opts.edition,
    logger: (...a) => logs.push(a.join(' ')),
  });
  w.logs = logs;
  return w;
}

export function makeClient(world) {
  const out = [];
  const data = [];
  const conn = {
    closed: false,
    send: (t) => out.push(t),
    data: (type, obj) => data.push({ type, obj }),
    echo() {},
    close() {
      this.closed = true;
    },
  };
  const s = new Session(world, conn);
  s.start();
  return {
    s,
    conn,
    out,
    data,
    get player() {
      return s.player;
    },
    async cmd(line) {
      out.length = 0;
      await s.input(line);
      return strip(out.join(''));
    },
    text() {
      return strip(out.join(''));
    },
    clear() {
      out.length = 0;
    },
  };
}

export async function newChar(world, id = 'tester', name = '測試者', gift = '20 20 20 20') {
  // 角色名字不能重複：同一個世界裡用預設名多開角色時，自動加一兩個字
  if (name === '測試者') {
    const X = '甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥';
    const tries = ['', ...X, ...[...X].flatMap((x) => [...X].map((y) => x + y))];
    name += tries.find((x) => !world.d.security.nameTaken(name + x)) ?? '';
  }
  const c = makeClient(world);
  await c.cmd(id);
  await c.cmd('y');
  if (!world.storage.passwordless) {
    await c.cmd('abcde');
    await c.cmd('abcde');
  }
  await c.cmd(name);
  await c.cmd('1');
  await c.cmd(gift);
  await c.cmd('y');
  await c.cmd('2');
  return c;
}

export function goto(world, p, roomId) {
  world.d.move.teleport(p, world.room(roomId));
}

// 推進世界直到條件成立（或超時）
export function until(world, cond, maxSeconds = 600) {
  for (let i = 0; i < maxSeconds * 4; i++) {
    if (cond()) return true;
    world.pulse();
  }
  return cond();
}
