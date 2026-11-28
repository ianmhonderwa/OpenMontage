// SOC-006 – The Ring of Invisibility. Source: Plato, Republic II 359c-360d (Jowett tr.).
// Invisibility is shown as floating objects; no violence is shown.
import { agora } from '../../engine/sets/agora.js';
import { meadow } from '../../engine/sets/meadow.js';
import { endcard } from '../../engine/sets/endcard.js';

export function build(ctx) {
  const { THREE, scene, camera, aimSun, SKIES, hemi, clamp, ease, easeOutBack, lerp, toon, outlined, makeStick, makeAnimal, SOCRATES, questionMark } = ctx;
  const A = agora(ctx, { crowd: true }); const G = A.group; const M = meadow(ctx); const MG = M.group; const E = endcard(ctx, SOCRATES);
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const cam = (x, y, z, lx, ly, lz, fov = 50) => { camera.position.set(x, y, z); camera.lookAt(lx, ly, lz); camera.fov = fov; };
  const talk = (r, t) => { r.expr(Math.sin(t * 11) > 0 ? 'open' : 'smile', 0.4); r.arms[1].sh.rotation.set(-0.3, 0, 1.3 + Math.sin(t * 3) * 0.3); r.arms[1].el.rotation.z = 0.5; };

  // --- people
  const soc = makeStick(SOCRATES); G.add(soc.root);
  const glaucon = makeStick({ robe: 0x3d7ea6, trim: 0xe0b84a, hair: 0x5a3a22, curls: true, seed: 161 }); G.add(glaucon.root);
  const gyges = makeStick({ robe: 0x9a7a5a, stripes: 0x7a5a3a, hair: 0x2a1a10, beard: 0x2a1a10, seed: 162 }); MG.add(gyges.root);
  const crook = outlined(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 6), toon(0x7a5a3a), 1.08); MG.add(crook);
  const sheep = [0, 1, 2].map(i => { const s = makeAnimal('lamb'); s.root.scale.setScalar(1.1); MG.add(s.root); return s; });

  // --- the crack in the earth, glowing
  const crack = new THREE.Group(); MG.add(crack);
  { const c = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.7), new THREE.MeshBasicMaterial({ color: 0x1a1208 })); c.rotation.x = -Math.PI / 2; c.position.y = 0.02; crack.add(c);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.35), new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.8 })); glow.rotation.x = -Math.PI / 2; glow.position.y = 0.03; crack.add(glow); crack.userData.glow = glow;
    for (const s of [-1, 1]) { const r = outlined(new THREE.DodecahedronGeometry(0.5), toon(0x8a7a6a), 1.05); r.position.set(s * 1.9, 0.25, 0); crack.add(r); } }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 10, 24), new THREE.MeshStandardMaterial({ color: 0xffc830, emissive: 0x8a6a00, metalness: 0.6, roughness: 0.3 })); MG.add(ring);
  const sparkles = Array.from({ length: 6 }, () => { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), new THREE.MeshBasicMaterial({ color: 0xffe066 })); MG.add(s); return s; });

  // --- the palace (built on the agora side): a throne, a crown, a loaf, a purse that float when Gyges is invisible
  const throne = new THREE.Group(); G.add(throne);
  { const seat = outlined(new THREE.BoxGeometry(1.4, 0.4, 1.2), toon(0xb83a3a), 1.03); seat.position.y = 0.9; throne.add(seat);
    const back = outlined(new THREE.BoxGeometry(1.4, 2.2, 0.25), toon(0xe0b84a), 1.03); back.position.set(0, 1.9, -0.5); throne.add(back);
    for (const x of [-0.6, 0.6]) for (const z of [-0.45, 0.45]) { const l = outlined(new THREE.BoxGeometry(0.16, 0.8, 0.16), toon(0xe0b84a), 1.06); l.position.set(x, 0.4, z); throne.add(l); } }
  const crown = new THREE.Group(); { const b = outlined(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 16, 1, true), toon(0xffc830, { side: THREE.DoubleSide }), 1.06); crown.add(b);
    for (let i = 0; i < 5; i++) { const p = outlined(new THREE.ConeGeometry(0.07, 0.22, 6), toon(0xffc830), 1.08); const a = i / 5 * Math.PI * 2; p.position.set(Math.cos(a) * 0.3, 0.2, Math.sin(a) * 0.3); crown.add(p); } } G.add(crown);
  const loaf = outlined(new THREE.CapsuleGeometry(0.18, 0.4, 4, 10), toon(0xd9a35a), 1.06); loaf.rotation.z = Math.PI / 2; G.add(loaf);
  const purse = outlined(new THREE.SphereGeometry(0.22, 12, 10), toon(0x8a5a36), 1.06); G.add(purse);
  const guard = makeStick({ robe: 0x8a2a2a, hat: 0xb0b0b0, hair: 0x2a1a10, seed: 163 }); G.add(guard.root);
  const qm = questionMark(); G.add(qm);
  const thought = new THREE.Group(); G.add(thought);
  { const c = new THREE.Mesh(new THREE.SphereGeometry(1.0, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })); c.scale.set(1.3, 0.9, 0.2); thought.add(c);
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.09, 10, 24), new THREE.MeshStandardMaterial({ color: 0xffc830, emissive: 0x8a6a00 })); r.position.z = 0.25; thought.add(r); }

  function reset(t) {
    E.group.visible = false; G.visible = false; MG.visible = false; M.shadeTree.visible = false; scene.background = SKIES.day; aimSun(V3(0, 0, -2), V3(-10, 20, 14), 0xfff0d0, 2.4); hemi.intensity = 1.5;
    A.reset(); A.crowd.forEach(c => { A.idle(c, t); if (c.z > -0.5 || Math.abs(c.x) < 2.2) c.r.root.visible = false; });
    for (const r of [soc, glaucon, gyges, guard]) { r.rest(); r.root.visible = false; r.root.rotation.set(0, 0, 0); r.expr('smile', 0.3); r.look(0, 0); }
    sheep.forEach(s => { s.root.visible = true; s.walk(0, 0); }); crack.visible = false; ring.visible = false; sparkles.forEach(s => s.visible = false); crook.visible = false;
    throne.visible = false; crown.visible = loaf.visible = purse.visible = false; qm.visible = false; thought.visible = false;
  }

  return [
    // 1 – Glaucon's story: a shepherd with his sheep finds a glowing crack after an earthquake
    (lt, d, t) => { reset(t); MG.visible = true; const u = lt / d;
      gyges.root.visible = true; crook.visible = true; gyges.root.position.set(-1.6, 0, 0.6); gyges.root.rotation.y = 0.6; gyges.expr(u > 0.5 ? 'open' : 'smile', 0.6);
      crook.position.set(-1.25, 1.1, 0.9); crook.rotation.z = 0.12;
      crack.visible = u > 0.35; crack.position.set(1.0, 0, -0.2); crack.scale.set(ease(clamp((u - 0.35) / 0.3)), 1, 1); crack.userData.glow.material.opacity = 0.5 + Math.sin(t * 6) * 0.3;
      const shake = u > 0.3 && u < 0.5 ? Math.sin(t * 60) * 0.05 : 0;
      sheep.forEach((s, i) => { s.root.position.set(-3.6 + i * 1.0, 0, -1.2 - (i % 2) * 0.6); s.root.rotation.y = 0.4; });
      cam(-0.6 + shake, 3.2, 10.0, -0.3, 1.2, -0.3, 54); },
    // 2 – he climbs down and finds a golden ring
    (lt, d, t) => { reset(t); MG.visible = true; const u = lt / d; crack.visible = true; crack.position.set(0.4, 0, -0.4); crack.scale.set(1, 1, 1); crack.userData.glow.material.opacity = 0.6;
      gyges.root.visible = true; gyges.root.position.set(0.4, lerp(0, -0.6, clamp(u / 0.3)), 0.3); gyges.expr('open', 0.9); gyges.arms[1].sh.rotation.set(-1.6, 0, 0.3);
      ring.visible = true; ring.position.set(0.75, 1.7 + Math.sin(t * 3) * 0.05, 0.7); ring.rotation.set(t * 1.5, t, 0); ring.scale.setScalar(0.6 + ease(clamp(u / 0.4)) * 0.3);
      sparkles.forEach((s, i) => { s.visible = true; const a = t * 2 + i; s.position.set(0.75 + Math.cos(a) * 0.6, 1.7 + Math.sin(a * 1.3) * 0.4, 0.7); });
      cam(0.4, 2.2, 6.5, 0.5, 1.3, 0.3, 50); },
    // 3 – he turns the ring and vanishes (pop of sparkles, the crook stands on its own)
    (lt, d, t) => { reset(t); MG.visible = true; const u = lt / d; const gone = u > 0.45;
      gyges.root.visible = !gone; gyges.root.position.set(0, 0, 0.6); gyges.expr('smile', 1.0); gyges.arms[1].sh.rotation.set(-1.2, 0, 0.6);
      crook.visible = true; crook.position.set(0.4, 1.1, 0.9); crook.rotation.z = gone ? Math.sin(t * 2) * 0.05 : 0.1;
      sparkles.forEach((s, i) => { const k = clamp((u - 0.42) / 0.25); s.visible = k > 0 && k < 1; const a = i / 6 * Math.PI * 2; s.position.set(Math.cos(a) * k * 1.6, 1.8 + Math.sin(a) * k * 1.2, 0.6); });
      sheep.forEach((s, i) => { s.root.position.set(-2.4 + i * 2.2, 0, -1.4); s.root.rotation.y = 0.2 * (i - 1); });
      cam(0, 2.6, 8.0, 0, 1.4, 0, 52); },
    // 4 – invisible: a loaf and purse float away, a guard is puzzled, the crown floats onto the throne
    (lt, d, t) => { reset(t); G.visible = true; const u = lt / d; throne.visible = true; throne.position.set(1.6, 0, -1.0);
      loaf.visible = u < 0.4; loaf.position.set(lerp(-2.6, -0.4, u / 0.4), 1.4 + Math.sin(t * 5) * 0.08, 0.8);
      purse.visible = u < 0.55; purse.position.set(lerp(-1.8, 0.4, clamp(u / 0.55)), 1.2 + Math.sin(t * 5 + 1) * 0.08, 0.4);
      guard.root.visible = true; guard.root.position.set(-1.6, 0, -0.6); guard.root.rotation.y = 0.5 + Math.sin(t * 2) * 0.6; guard.expr('open', -0.4);
      qm.visible = true; qm.position.set(-1.6, 3.4 + Math.sin(t * 3) * 0.08, -0.6);
      crown.visible = true; const k = ease(clamp((u - 0.5) / 0.4)); crown.position.set(lerp(-0.6, 1.6, k), lerp(1.6, 2.5, k) + Math.sin(t * 4) * 0.05 * (1 - k), lerp(0.6, -0.9, k)); crown.rotation.y = t;
      cam(0, 3.0, 9.0, 0, 1.6, -0.3, 52); },
    // 5 – Glaucon asks Socrates: wouldn't anyone do the same?
    (lt, d, t) => { reset(t); G.visible = true; glaucon.root.visible = soc.root.visible = true;
      glaucon.root.position.set(1.3, 0, 0.6); glaucon.root.rotation.y = -0.6; talk(glaucon, t);
      soc.root.position.set(-1.2, 0, 0.6); soc.root.rotation.y = 0.6; soc.expr('flat', 0.2);
      thought.visible = true; thought.position.set(1.6, 4.0, 0.4);
      cam(0, 2.8, 8.6, 0, 1.9, 0.3, 50); },
    // 6 – "Be honest: what would you do?" – Socrates turns to the viewer
    (lt, d, t) => { reset(t); G.visible = true; soc.root.visible = true; soc.root.position.set(0, 0, 0.8); talk(soc, t); soc.look(0, 0.1);
      qm.visible = true; qm.position.set(1.1, 2.9 + Math.sin(t * 3) * 0.1, 0.8);
      cam(0, 2.6, 6.0, 0, 2.0, 0.6, 46); },
    // 7 – Socrates: a good person acts the same with or without the ring (he takes it off and sets it down)
    (lt, d, t) => { reset(t); G.visible = true; const u = lt / d; soc.root.visible = glaucon.root.visible = true;
      soc.root.position.set(-1.2, 0, 0.6); soc.root.rotation.y = 0.6; talk(soc, t);
      glaucon.root.position.set(1.3, 0, 0.6); glaucon.root.rotation.y = -0.6; glaucon.expr(u > 0.5 ? 'smile' : 'flat', 0.8);
      thought.visible = u < 0.5; thought.position.set(-1.2, 4.0, 0.4);
      cam(0, 2.8, 8.6, 0, 1.9, 0.3, 50); },
    // 8 – end card
    (lt, d, t) => { G.visible = MG.visible = false; E.group.visible = true; E.update(lt); },
  ];
}
