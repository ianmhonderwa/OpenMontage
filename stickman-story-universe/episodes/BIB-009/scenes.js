// BIB-009 – The Tower of Babel. Source: Genesis 11:1-9 (KJV). God is never drawn: only a warm light from above. v2 look.
import { endcard } from '../../engine/sets/endcard.js';
export function build(ctx) {
  const { THREE, scene, camera, aimSun, SKIES, hemi, clamp, ease, easeOutBack, lerp, toon, outlined, makeStick, makeAnimal, questionMark, STORYTELLER } = ctx;
  const E = endcard(ctx, STORYTELLER); const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const mesh = (g, m) => { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; return x; };
  const G = new THREE.Group(); scene.add(G);
  const cam = (x, y, z, lx, ly, lz, fov = 50) => { camera.position.set(x, y, z); camera.lookAt(lx, ly, lz); camera.fov = fov; };

  // the plain of Shinar: sandy ground, distant dunes, a river with reeds, palms
  const ground = mesh(new THREE.CircleGeometry(90, 48), toon(0xd9c08a)); ground.rotation.x = -Math.PI / 2; G.add(ground);
  [[-22, -34, 14, 5], [10, -38, 18, 6], [32, -30, 12, 4]].forEach(([x, z, r, h]) => { const m = mesh(new THREE.SphereGeometry(r, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xc9a466)); m.scale.y = h / r; m.position.set(x, 0, z); G.add(m); });
  const river = mesh(new THREE.PlaneGeometry(90, 3), toon(0x5bb3e0)); river.rotation.x = -Math.PI / 2; river.position.set(0, 0.02, -16); G.add(river);
  for (const [x, z] of [[-12, -12], [13, -11], [-17, -6], [17, -5]]) { const p = new THREE.Group(); p.position.set(x, 0, z); G.add(p);
    for (let i = 0; i < 5; i++) { const s = outlined(new THREE.CylinderGeometry(0.18, 0.22, 1.0, 8), toon(0x8a6a44), 1.04); s.position.set(i * 0.08, 0.5 + i * 0.95, 0); p.add(s); }
    for (let i = 0; i < 6; i++) { const l = outlined(new THREE.ConeGeometry(0.3, 2.4, 6), toon(0x4f8a3a), 1.04); l.position.set(0.4, 5.0, 0); l.rotation.set(Math.cos(i) * 0.5, i * 1.05, 1.6); l.translateY(1.0); p.add(l); } }

  // the tower: a stepped ziggurat built in 7 tiers that rise one by one
  const tower = new THREE.Group(); tower.position.set(0, 0, -6); G.add(tower);
  const tiers = Array.from({ length: 7 }, (_, i) => { const w = 7.5 - i * 0.9; const t = outlined(new THREE.BoxGeometry(w, 1.5, w), toon(i % 2 ? 0xc0703a : 0xb5653a), 1.02); t.position.y = 0.75 + i * 1.5; tower.add(t);
    const ramp = mesh(new THREE.BoxGeometry(1.0, 0.15, w * 0.6), toon(0x9a5a30)); ramp.position.set(w / 2 + 0.3, 0, 0); ramp.rotation.z = -0.6; t.add(ramp); return t; });
  const scaffold = Array.from({ length: 4 }, (_, i) => { const p = outlined(new THREE.CylinderGeometry(0.06, 0.06, 4, 6), toon(0x8a6a44), 1.08); p.position.set(-2.6 + i * 1.7, 0, 3.2); tower.add(p); return p; });

  // bricks, a brick kiln, mortar bucket
  const bricks = Array.from({ length: 10 }, (_, i) => { const b = outlined(new THREE.BoxGeometry(0.5, 0.22, 0.28), toon(0xb5653a), 1.06); b.position.set(-3.6 + (i % 5) * 0.55, 0.11 + Math.floor(i / 5) * 0.23, 1.8); G.add(b); return b; });
  const kiln = new THREE.Group(); kiln.position.set(2.2, 0, -0.6); G.add(kiln);
  { const k = outlined(new THREE.CylinderGeometry(0.9, 1.1, 1.5, 14), toon(0x9a7a5a), 1.03); k.position.y = 0.75; kiln.add(k);
    const f = new THREE.Mesh(new THREE.CircleGeometry(0.35, 14), new THREE.MeshBasicMaterial({ color: 0xff8a2a })); f.position.set(0, 0.5, 1.06); kiln.add(f); }
  const bucket = outlined(new THREE.CylinderGeometry(0.28, 0.22, 0.4, 12), toon(0x6b5a4a), 1.06); G.add(bucket);
  const handBrick = outlined(new THREE.BoxGeometry(0.5, 0.22, 0.28), toon(0xb5653a), 1.06); G.add(handBrick);

  // people
  const leader = makeStick({ robe: 0xc8553d, trim: 0xe0b84a, hair: 0x2a1a10, beard: 0x2a1a10, seed: 901 }); G.add(leader.root);
  const cols = [0x3d7ea6, 0x4f8a4b, 0xe0a030, 0x8e5ba8, 0x2a9d8f, 0x9a7a5a];
  const crowd = cols.map((c, i) => { const r = makeStick({ robe: c, robeLong: i % 2 === 0, hair: i % 3 ? 0x1a1a1a : 0x5a3a22, curls: i % 2 === 1, seed: 910 + i }); G.add(r.root); return r; });
  const [b1, b2] = [crowd[0], crowd[1]];
  // the goat: a lamb with a brown coat and horns
  const goat = makeAnimal('lamb'); goat.root.scale.setScalar(1.0); G.add(goat.root);
  goat.root.traverse(o => { if (o.isMesh && o.material?.color?.getHex?.() === 0xffffff) o.material = toon(0x9a7a5a); });
  for (const s of [-1, 1]) { const h = outlined(new THREE.ConeGeometry(0.06, 0.3, 6), toon(0xe9dcc0), 1.08); h.position.set(s * 0.12, 1.05, 0.55); h.rotation.x = -0.5; goat.root.add(h); }

  // a warm light from above (the Lord comes down; never drawn)
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 6, 30, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false })); beam.position.set(0, 15, -6); G.add(beam);
  const qms = [questionMark(), questionMark(), questionMark()]; qms.forEach(q => G.add(q));
  const bubbles = Array.from({ length: 3 }, () => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 10), new THREE.MeshBasicMaterial({ color: 0xffffff })); c.scale.set(1.2, 0.8, 0.2); g.add(c); G.add(g); return g; });
  const glyphCols = [0xc8553d, 0x3d7ea6, 0x4f8a4b];
  bubbles.forEach((g, i) => { for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(i === 0 ? new THREE.BoxGeometry(0.18, 0.18, 0.05) : i === 1 ? new THREE.SphereGeometry(0.1, 8, 6) : new THREE.ConeGeometry(0.11, 0.2, 3), new THREE.MeshBasicMaterial({ color: glyphCols[i] })); s.position.set(-0.3 + k * 0.3, 0, 0.15); g.add(s); } });

  const people = [leader, ...crowd];
  function reset(t) { G.visible = true; E.group.visible = false; scene.background = SKIES.day; aimSun(V3(0, 0, -3), V3(-10, 22, 14), 0xfff0d0, 2.4); hemi.intensity = 1.5;
    people.forEach(r => { r.rest(); r.root.visible = false; r.root.rotation.set(0, 0, 0); r.expr('smile', 0.3); r.look(0, 0); });
    tower.visible = false; tiers.forEach(t => t.visible = true); scaffold.forEach(s => s.visible = false); bricks.forEach(b => b.visible = false); kiln.visible = false; bucket.visible = false; handBrick.visible = false;
    goat.root.visible = false; goat.walk(0, 0); beam.material.opacity = 0; qms.forEach(q => q.visible = false); bubbles.forEach(b => b.visible = false); }
  const talk = (r, t) => { r.expr(Math.sin(t * 11) > 0 ? 'open' : 'smile', 0.5); r.arms[1].sh.rotation.set(-0.3, 0, 1.4 + Math.sin(t * 3) * 0.3); r.arms[1].el.rotation.z = 0.5; };
  const ring = (n, cx, cz, r0) => { for (let i = 0; i < n; i++) { const a = -2.4 + i * (1.6 / Math.max(1, n - 1)) * 1.8; } };

  return [
    // 1 – one language: everyone chatting happily, same speech bubble shape
    (lt, d, t) => { reset(t); crowd.forEach((r, i) => { r.root.visible = true; r.root.position.set(-3.2 + i * 1.3, 0, 0.4 + (i % 2) * 0.8); r.root.rotation.y = i % 2 ? -0.5 : 0.5; if (i % 2 === 0) talk(r, t + i); else r.expr('smile', 0.8); });
      bubbles[1].visible = true; bubbles[1].position.set(-0.6, 3.4 + Math.sin(t * 2) * 0.08, 0.6);
      cam(0, 2.8, 10.5, 0, 1.6, 0.4, 54); },
    // 2 – they settle on the wide plain of Shinar; the leader has a big idea
    (lt, d, t) => { reset(t); const u = lt / d; crowd.forEach((r, i) => { r.root.visible = true; const k = ease(clamp(u / 0.6)); r.root.position.set(lerp(-9 + i * 0.6, -3.5 + i * 1.4, k), 0, lerp(4, 0.8 + (i % 2) * 0.6, k)); r.root.rotation.y = 0.9; r.walk(t * 8 + i, 1 - k); });
      leader.root.visible = true; leader.root.position.set(1.6, 0, 1.2); leader.root.rotation.y = -0.6; leader.expr(u > 0.6 ? 'open' : 'smile', 1.0); if (u > 0.6) leader.arms[1].sh.rotation.set(-2.6, 0, 0.3);
      cam(-0.6, 4.0, 13.0, -0.6, 1.4, 0, 56); },
    // 3 – "Let's make bricks… build a tower to heaven": kiln, brick pile, leader points up
    (lt, d, t) => { reset(t); const u = lt / d; kiln.visible = true; bricks.forEach((b, i) => b.visible = i < Math.floor(u * 12));
      leader.root.visible = true; leader.root.position.set(0.6, 0, 0.8); talk(leader, t); leader.arms[0].sh.rotation.set(-2.8, 0, -0.2);
      b1.root.visible = b2.root.visible = true; b1.root.position.set(-2.6, 0, 0.9); b1.root.rotation.y = 0.5; b2.root.position.set(2.6, 0, 1.6); b2.root.rotation.y = -0.8; b2.arms[0].sh.rotation.set(-1.4, 0, 0); b1.expr('smile', 0.9);
      cam(0.2, 3.2, 11.0, 0.3, 1.8, 0.6, 54); },
    // 4 – up it goes, layer after layer
    (lt, d, t) => { reset(t); const u = lt / d; tower.visible = true; scaffold.forEach(s => s.visible = true);
      const n = Math.min(7, 2 + Math.floor(u * 6)); tiers.forEach((tt, i) => { tt.visible = i < n; });
      crowd.forEach((r, i) => { r.root.visible = true; r.root.position.set(-4.5 + i * 1.8, 0, 1.6 + (i % 2) * 0.6); r.root.rotation.y = Math.PI; r.walk(t * 6 + i, 0.4); });
      cam(0, lerp(3, 8, ease(u)), lerp(14, 20, ease(u)), 0, lerp(3, 7, ease(u)), -6, 58); },
    // 5 – a warm light from above; the builder asks for a brick and is handed a goat
    (lt, d, t) => { reset(t); const u = lt / d; tower.visible = true; beam.material.opacity = 0.35 * ease(clamp(u / 0.3)) * (1 - clamp((u - 0.45) / 0.15));
      b1.root.visible = b2.root.visible = true; b1.root.position.set(-1.1, 0, 1.4); b1.root.rotation.y = 0.7; b2.root.position.set(1.2, 0, 1.6); b2.root.rotation.y = -0.7;
      if (u > 0.5) { talk(b1, t); b1.arms[0].sh.rotation.set(-1.4, 0, 0); goat.root.visible = true; const k = ease(clamp((u - 0.62) / 0.2)); goat.root.position.set(lerp(1.4, 0.0, k), 0, 1.6); goat.root.rotation.y = -Math.PI / 2; goat.walk(t * 8, 1 - k);
        b2.expr('smile', 1.0); if (u > 0.85) b1.expr('open', 1.0); }
      cam(0, 3.2, lerp(16, 8.5, ease(clamp(u / 0.5))), 0, lerp(6, 1.5, ease(clamp(u / 0.5))), lerp(-4, 1, ease(clamp(u / 0.5))), 54); },
    // 6 – "Mortar, please!" "Mor-tar-plees?" – different speech bubbles; nobody understands; building stops
    (lt, d, t) => { reset(t); tower.visible = true; [4, 5, 6].forEach(i => tiers[i].visible = false); scaffold.forEach(s => s.visible = true);
      [b1, b2, crowd[2]].forEach((r, i) => { r.root.visible = true; r.root.position.set(-2.4 + i * 2.4, 0, 1.4); r.root.rotation.y = [0.5, 0, -0.5][i]; talk(r, t + i * 0.7); });
      bubbles.forEach((b, i) => { b.visible = true; b.position.set(-2.4 + i * 2.4, 3.5 + Math.sin(t * 2 + i) * 0.08, 1.4); b.children.forEach((c, k) => { if (k > 0) c.material.color.setHex(glyphCols[i]); }); });
      qms.forEach((q, i) => { q.visible = Math.sin(t * 3 + i) > 0; q.position.set(-2.4 + i * 2.4, 4.6, 1.4); });
      bucket.visible = true; bucket.position.set(0, 0.2, 2.4); cam(0, 3.0, 10.5, 0, 2.0, 0.6, 54); },
    // 7 – they scatter across the earth; the unfinished tower stands alone
    (lt, d, t) => { reset(t); const u = lt / d; tower.visible = true; [4, 5, 6].forEach(i => tiers[i].visible = false); scaffold.forEach(s => s.visible = true);
      crowd.forEach((r, i) => { r.root.visible = true; const a = -Math.PI / 2 + (i - 2.5) * 0.55; const k = ease(u); r.root.position.set(Math.cos(a) * lerp(1.5, 10, k), 0, 2 - Math.sin(a) * lerp(1.5, 10, k) * 0.5 + 0.5); r.root.rotation.y = Math.atan2(Math.cos(a), -Math.sin(a)); r.walk(t * 8 + i, 1); });
      cam(0, lerp(6, 10, u), lerp(14, 18, u), 0, 2.5, -2, 58); },
    // 8 – end card
    (lt, d, t) => { G.visible = false; E.group.visible = true; E.update(lt); },
  ];
}
