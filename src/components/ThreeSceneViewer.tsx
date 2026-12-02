import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCw, Pause, Play, Eye, AlertTriangle } from 'lucide-react';
import { Scene3DType } from '../data/hueData';

interface ThreeSceneViewerProps {
  sceneType: Scene3DType;
  caption: string;
}

type CameraPreset = 'overview' | 'closeup' | 'aerial';

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 120);
    grad.addColorStop(0, 'rgba(30, 27, 24, 0.42)');
    grad.addColorStop(0.55, 'rgba(30, 27, 24, 0.16)');
    grad.addColorStop(1, 'rgba(30, 27, 24, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildSceneSubject(type: Scene3DType): THREE.Group {
  const root = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xd6cec0,
    roughness: 0.85,
    metalness: 0.05,
  });
  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x6b645c,
    roughness: 0.88,
    metalness: 0.08,
  });
  const goldRoofMat = new THREE.MeshStandardMaterial({
    color: 0xd99b26,
    roughness: 0.28,
    metalness: 0.55,
  });
  const redWoodMat = new THREE.MeshStandardMaterial({
    color: 0x8f241e,
    roughness: 0.55,
    metalness: 0.1,
  });
  const plumMat = new THREE.MeshStandardMaterial({
    color: 0x5b21b6,
    roughness: 0.45,
    metalness: 0.2,
  });
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x1d788c,
    roughness: 0.15,
    metalness: 0.1,
    clearcoat: 0.9,
  });
  const foliageMat = new THREE.MeshStandardMaterial({
    color: 0x246b42,
    roughness: 0.8,
    metalness: 0.02,
  });
  const ceramicMat = new THREE.MeshPhysicalMaterial({
    color: 0xfaf7f2,
    roughness: 0.18,
    metalness: 0.05,
    clearcoat: 0.85,
  });
  const bambooMat = new THREE.MeshStandardMaterial({
    color: 0xc59b57,
    roughness: 0.72,
    metalness: 0.04,
  });

  // Ground plinth
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.6, 0.28, 48), stoneMat);
  plinth.position.y = -0.14;
  plinth.receiveShadow = true;
  root.add(plinth);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(3.42, 0.05, 12, 64),
    new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.35, metalness: 0.65 }),
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.01;
  root.add(rim);

  if (type === 'citadel') {
    // Moat water ring
    const moat = new THREE.Mesh(new THREE.CylinderGeometry(3.15, 3.15, 0.04, 48), waterMat);
    moat.position.y = 0.02;
    moat.receiveShadow = true;
    root.add(moat);

    // Stone U-shaped base
    const baseWall = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.85, 1.4), darkStoneMat);
    baseWall.position.set(0, 0.44, -0.2);
    baseWall.castShadow = true;
    baseWall.receiveShadow = true;
    root.add(baseWall);

    // Left & right wings
    [-1.55, 1.55].forEach((x) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.85, 1.3), darkStoneMat);
      wing.position.set(x, 0.44, 0.75);
      wing.castShadow = true;
      root.add(wing);
    });

    // Five portals accent
    [-0.9, -0.45, 0, 0.45, 0.9].forEach((x, idx) => {
      const portal = new THREE.Mesh(
        new THREE.BoxGeometry(idx === 2 ? 0.34 : 0.24, idx === 2 ? 0.56 : 0.45, 1.44),
        new THREE.MeshStandardMaterial({ color: 0x261d17, roughness: 0.9 }),
      );
      portal.position.set(x, idx === 2 ? 0.3 : 0.25, -0.2);
      root.add(portal);
    });

    // Ngu Phung Pavilion pillars + upper hall
    const hall = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.62, 0.82), redWoodMat);
    hall.position.set(0, 1.18, -0.2);
    hall.castShadow = true;
    root.add(hall);

    const roofLower = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 1.2), goldRoofMat);
    roofLower.position.set(0, 1.52, -0.2);
    roofLower.castShadow = true;
    root.add(roofLower);

    const upperPavilion = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.45, 0.68), redWoodMat);
    upperPavilion.position.set(0, 1.78, -0.2);
    upperPavilion.castShadow = true;
    root.add(upperPavilion);

    const roofTop = new THREE.Mesh(new THREE.ConeGeometry(1.15, 0.52, 4), goldRoofMat);
    roofTop.rotation.y = Math.PI / 4;
    roofTop.position.set(0, 2.26, -0.2);
    roofTop.castShadow = true;
    root.add(roofTop);

    // Stone bridge across moat
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 1.8), stoneMat);
    bridge.position.set(0, 0.08, 1.35);
    bridge.castShadow = true;
    root.add(bridge);
  } else if (type === 'pagoda') {
    const grass = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, 0.06, 48), foliageMat);
    grass.position.y = 0.03;
    grass.receiveShadow = true;
    root.add(grass);

    // Octagonal pedestal
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.32, 0.35, 8), darkStoneMat);
    pedestal.position.y = 0.22;
    pedestal.castShadow = true;
    root.add(pedestal);

    // 7 octagonal tiers of Phuoc Duyen Tower
    const brickMat = new THREE.MeshStandardMaterial({ color: 0xa64438, roughness: 0.78 });
    let currentY = 0.4;
    for (let i = 0; i < 7; i++) {
      const radius = 0.88 - i * 0.085;
      const tierH = 0.32 - i * 0.015;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.92, radius, tierH, 8), brickMat);
      body.position.y = currentY + tierH / 2;
      body.castShadow = true;
      root.add(body);

      const eave = new THREE.Mesh(
        new THREE.ConeGeometry(radius * 1.24, 0.13, 8),
        i === 6 ? goldRoofMat : darkStoneMat,
      );
      eave.position.y = currentY + tierH + 0.04;
      eave.castShadow = true;
      root.add(eave);
      currentY += tierH + 0.07;
    }

    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.09, 0.45, 12), goldRoofMat);
    spire.position.y = currentY + 0.22;
    root.add(spire);

    // Pine trees flanking
    [
      [-1.8, -0.8],
      [1.85, -0.6],
      [-1.6, 1.2],
      [1.7, 1.1],
    ].forEach(([x, z]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.45, 8), redWoodMat);
      trunk.position.set(x, 0.25, z);
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.95, 8), foliageMat);
      canopy.position.set(x, 0.78, z);
      canopy.castShadow = true;
      root.add(trunk, canopy);
    });
  } else if (type === 'tomb') {
    // 3 stepped stone terraces
    for (let t = 0; t < 3; t++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(4.2 - t * 0.6, 0.28, 3.8 - t * 0.7),
        darkStoneMat,
      );
      step.position.set(0, 0.14 + t * 0.28, -t * 0.35);
      step.castShadow = true;
      step.receiveShadow = true;
      root.add(step);
    }

    // Dragon staircase ramp
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 2.2), stoneMat);
    ramp.position.set(0, 0.42, 0.95);
    ramp.rotation.x = 0.24;
    ramp.castShadow = true;
    root.add(ramp);

    // Pair of obelisks
    [-1.45, 1.45].forEach((x) => {
      const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 1.65, 4), stoneMat);
      obelisk.rotation.y = Math.PI / 4;
      obelisk.position.set(x, 1.15, 0.25);
      obelisk.castShadow = true;
      root.add(obelisk);
    });

    // Thien Dinh Palace
    const palace = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.85, 1.15), stoneMat);
    palace.position.set(0, 1.25, -0.8);
    palace.castShadow = true;
    root.add(palace);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.48, 4), goldRoofMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.set(0, 1.9, -0.8);
    roof.castShadow = true;
    root.add(roof);
  } else if (type === 'hills') {
    const riverBase = new THREE.Mesh(new THREE.CylinderGeometry(3.15, 3.15, 0.05, 48), waterMat);
    riverBase.position.y = 0.03;
    root.add(riverBase);

    const hill1 = new THREE.Mesh(
      new THREE.SphereGeometry(1.9, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      foliageMat,
    );
    hill1.scale.set(1.2, 0.68, 0.95);
    hill1.position.set(-0.6, 0.04, -0.5);
    hill1.castShadow = true;
    root.add(hill1);

    const hill2 = new THREE.Mesh(
      new THREE.SphereGeometry(1.4, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 }),
    );
    hill2.scale.set(1.1, 0.55, 1);
    hill2.position.set(1.2, 0.04, 0.5);
    root.add(hill2);

    // Viewing pavilion on hilltop
    const gazeboBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.14, 6), stoneMat);
    gazeboBase.position.set(-0.6, 1.28, -0.5);
    const gazeboRoof = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.35, 6), plumMat);
    gazeboRoof.position.set(-0.6, 1.65, -0.5);
    gazeboRoof.castShadow = true;
    root.add(gazeboBase, gazeboRoof);

    // Pine trees
    [
      [-1.5, -0.2],
      [-0.2, -1.2],
      [0.3, 0.1],
      [1.3, 0.3],
    ].forEach(([x, z]) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.65, 8), foliageMat);
      cone.position.set(x, 0.95, z);
      cone.castShadow = true;
      root.add(cone);
    });
  } else if (type === 'lagoon') {
    const lagoonWater = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.06, 48), waterMat);
    lagoonWater.position.y = 0.03;
    lagoonWater.receiveShadow = true;
    root.add(lagoonWater);

    // Bamboo stilt hut (Nha cho)
    [
      [-0.85, -0.65],
      [0.85, -0.65],
      [-0.85, 0.55],
      [0.85, 0.55],
    ].forEach(([x, z]) => {
      const stilt = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.9, 8), bambooMat);
      stilt.position.set(x, 0.45, z);
      root.add(stilt);
    });

    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.08, 1.55), bambooMat);
    deck.position.set(0, 0.62, -0.05);
    deck.castShadow = true;
    root.add(deck);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.68, 1.05), redWoodMat);
    cabin.position.set(0, 1.0, -0.15);
    cabin.castShadow = true;
    root.add(cabin);

    const thatchRoof = new THREE.Mesh(new THREE.ConeGeometry(1.15, 0.46, 4), bambooMat);
    thatchRoof.rotation.y = Math.PI / 4;
    thatchRoof.position.set(0, 1.55, -0.15);
    thatchRoof.castShadow = true;
    root.add(thatchRoof);

    // Sampan wooden boat
    const boatHull = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 1.25, 6, 12), bambooMat);
    boatHull.rotation.z = Math.PI / 2;
    boatHull.rotation.y = 0.45;
    boatHull.scale.set(0.65, 1, 1.15);
    boatHull.position.set(0.75, 0.14, 1.35);
    boatHull.castShadow = true;
    root.add(boatHull);
  } else if (type === 'bay') {
    const sea = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.06, 48), waterMat);
    sea.position.y = 0.03;
    root.add(sea);

    // Curved golden beach
    const beach = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.42, 12, 36, Math.PI * 0.9),
      new THREE.MeshStandardMaterial({ color: 0xf4d58d, roughness: 0.9 }),
    );
    beach.rotation.x = Math.PI / 2;
    beach.rotation.z = -0.3;
    beach.position.set(0, 0.06, 0.2);
    root.add(beach);

    // Hai Van mountain peaks
    [
      [-1.3, -1.2, 1.15],
      [-0.1, -1.5, 1.55],
      [1.1, -1.1, 0.95],
    ].forEach(([x, z, h]) => {
      const peak = new THREE.Mesh(new THREE.ConeGeometry(1.15, h, 7), foliageMat);
      peak.position.set(x, h / 2, z);
      peak.castShadow = true;
      root.add(peak);
    });
  } else if (type === 'bun-bo') {
    // Lathe ceramic bowl
    const points = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.75, 0.04),
      new THREE.Vector2(1.25, 0.45),
      new THREE.Vector2(1.55, 1.08),
      new THREE.Vector2(1.45, 1.12),
      new THREE.Vector2(1.15, 0.48),
      new THREE.Vector2(0, 0.14),
    ];
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(points, 40), ceramicMat);
    bowl.castShadow = true;
    bowl.receiveShadow = true;
    root.add(bowl);

    // Blue porcelain rim band
    const blueRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.5, 0.035, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.25 }),
    );
    blueRim.rotation.x = Math.PI / 2;
    blueRim.position.y = 1.09;
    root.add(blueRim);

    // Broth surface
    const broth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.38, 1.38, 0.05, 40),
      new THREE.MeshPhysicalMaterial({ color: 0xc2410c, roughness: 0.12, clearcoat: 0.9 }),
    );
    broth.position.y = 0.88;
    root.add(broth);

    // Beef shank slices & pork roll
    const meatMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.65 });
    [
      [-0.35, 0.94, 0.2],
      [0.2, 0.95, -0.25],
      [0.45, 0.94, 0.28],
    ].forEach(([x, y, z], i) => {
      const slice = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.09, 16), meatMat);
      slice.position.set(x, y, z);
      slice.rotation.x = 0.25 * (i - 1);
      slice.castShadow = true;
      root.add(slice);
    });

    // Fresh herbs cluster
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), foliageMat);
      leaf.scale.set(1.3, 0.45, 0.8);
      leaf.position.set(Math.cos(angle) * 0.35, 1.02, Math.sin(angle) * 0.35);
      root.add(leaf);
    }

    // Chopsticks resting on rim
    [-0.1, 0.12].forEach((offset) => {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.015, 2.8, 8), redWoodMat);
      stick.rotation.z = Math.PI / 2;
      stick.rotation.y = 0.18;
      stick.position.set(0.35, 1.15, 0.72 + offset);
      root.add(stick);
    });
  } else if (type === 'banh-beo') {
    // Bamboo tray
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.05, 0.14, 40), bambooMat);
    tray.position.y = 0.08;
    tray.castShadow = true;
    root.add(tray);

    const shrimpMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.75 });
    // 5 small ceramic saucers in a ring
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const sx = Math.cos(a) * 1.12;
      const sz = Math.sin(a) * 1.12;
      const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.38, 0.14, 24), ceramicMat);
      saucer.position.set(sx, 0.22, sz);
      saucer.castShadow = true;
      const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.07, 24), ceramicMat);
      cake.position.set(sx, 0.27, sz);
      const topping = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8), shrimpMat);
      topping.scale.set(1, 0.35, 1);
      topping.position.set(sx, 0.32, sz);
      root.add(saucer, cake, topping);
    }

    // Central fish sauce bowl
    const sauceBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.32, 0.28, 24), ceramicMat);
    sauceBowl.position.set(0, 0.28, 0);
    const sauce = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.04, 24),
      new THREE.MeshPhysicalMaterial({ color: 0xd97706, roughness: 0.15, clearcoat: 0.9 }),
    );
    sauce.position.set(0, 0.4, 0);
    root.add(sauceBowl, sauce);
  } else if (type === 'com-hen') {
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 0.82, 0.72, 32), ceramicMat);
    bowl.position.y = 0.38;
    bowl.castShadow = true;
    root.add(bowl);

    const rice = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xfefce8, roughness: 0.8 }),
    );
    rice.scale.set(1, 0.42, 1);
    rice.position.y = 0.72;
    root.add(rice);

    const herbRing = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.16, 10, 24), foliageMat);
    herbRing.rotation.x = Math.PI / 2;
    herbRing.position.y = 0.84;
    root.add(herbRing);

    const brothCup = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.4, 0.55, 24), ceramicMat);
    brothCup.position.set(1.75, 0.28, 0.4);
    brothCup.castShadow = true;
    root.add(brothCup);
  } else if (type === 'nem-lui') {
    // Clay brazier
    const brazier = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.85, 0.75, 24), redWoodMat);
    brazier.position.set(-0.4, 0.38, 0);
    brazier.castShadow = true;
    root.add(brazier);

    const ember = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.92, 0.08, 24),
      new THREE.MeshStandardMaterial({ color: 0xea580c, emissive: 0x9a3412, roughness: 0.85 }),
    );
    ember.position.set(-0.4, 0.74, 0);
    root.add(ember);

    const meatMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.58 });
    [-0.45, -0.15, 0.15, 0.45].forEach((z) => {
      const skewer = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.3, 8), foliageMat);
      skewer.rotation.z = Math.PI / 2;
      skewer.position.set(-0.4, 0.86, z);
      const roll = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.9, 6, 12), meatMat);
      roll.rotation.z = Math.PI / 2;
      roll.position.set(-0.4, 0.86, z);
      roll.castShadow = true;
      root.add(skewer, roll);
    });

    const sauceBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.42, 0.35, 24), ceramicMat);
    sauceBowl.position.set(1.45, 0.18, 0.3);
    const peanutSauce = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.5, 0.05, 24),
      new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.45 }),
    );
    peanutSauce.position.set(1.45, 0.34, 0.3);
    root.add(sauceBowl, peanutSauce);
  } else {
    // Che Hue 3 cups on brass tray
    const brassTray = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 1.95, 0.1, 40), goldRoofMat);
    brassTray.position.y = 0.06;
    brassTray.castShadow = true;
    root.add(brassTray);

    const cupColors = [0xf59e0b, 0x7c3aed, 0x10b981];
    [
      [-0.95, 0.45],
      [0, -0.85],
      [0.95, 0.45],
    ].forEach(([x, z], idx) => {
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.34, 0.92, 24),
        new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.45,
          roughness: 0.1,
          clearcoat: 1,
        }),
      );
      glass.position.set(x, 0.56, z);
      const cheBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.4, 0.3, 0.72, 24),
        new THREE.MeshStandardMaterial({ color: cupColors[idx], roughness: 0.35 }),
      );
      cheBody.position.set(x, 0.48, z);
      const coconutTop = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.08, 24), ceramicMat);
      coconutTop.position.set(x, 0.86, z);
      root.add(glass, cheBody, coconutTop);
    });
  }

  return root;
}

export const ThreeSceneViewer: React.FC<ThreeSceneViewerProps> = ({ sceneType, caption }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [preset, setPreset] = useState<CameraPreset>('overview');
  const [webglError, setWebglError] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  const transitionActiveRef = useRef(false);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const requestRenderRef = useRef<() => void>(() => {});

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
      requestRenderRef.current();
    }
  }, [autoRotate]);

  const applyPreset = (nextPreset: CameraPreset) => {
    setPreset(nextPreset);
    if (nextPreset === 'overview') {
      _targetPos.set(4.5, 3.1, 4.8);
      _targetLook.set(0, 0.7, 0);
    } else if (nextPreset === 'closeup') {
      _targetPos.set(2.3, 1.6, 2.5);
      _targetLook.set(0, 0.85, 0);
    } else {
      _targetPos.set(0.4, 6.2, 2.4);
      _targetLook.set(0, 0.4, 0);
    }
    transitionActiveRef.current = true;
    requestRenderRef.current();
  };

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = mount.clientWidth || 640;
    const height = mount.clientHeight || 380;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = 0xf4efe6;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.032);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(4.5, 3.1, 4.8);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.7, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.4;
    controls.maxDistance = 9.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 1.4;
    controlsRef.current = controls;

    // 3-point warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0xfffbeb, 0x94a3b8, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(5, 8, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc4b5fd, 0.9);
    rimLight.position.set(-5, 4, -5);
    scene.add(rimLight);

    // Soft contact shadow plane
    const shadowTex = createContactShadowTexture();
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(8.5, 8.5),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.45,
      }),
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = -0.28;
    scene.add(contactPlane);

    const subject = buildSceneSubject(sceneType);
    scene.add(subject);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const onControlStart = () => {
      transitionActiveRef.current = false;
    };
    controls.addEventListener('start', onControlStart);

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (transitionActiveRef.current) {
        const factor = 1 - Math.exp(-6 * dt);
        camera.position.lerp(_targetPos, factor);
        controls.target.lerp(_targetLook, factor);
        if (
          camera.position.distanceTo(_targetPos) < 0.03 &&
          controls.target.distanceTo(_targetLook) < 0.03
        ) {
          camera.position.copy(_targetPos);
          controls.target.copy(_targetLook);
          transitionActiveRef.current = false;
        }
      }

      controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    requestRenderRef.current = () => {
      if (isSoftwareGl) {
        controls.update();
        renderer.render(scene, camera);
      }
    };

    tick();

    const handleResize = () => {
      if (!mount || disposed) return;
      const w = mount.clientWidth || 640;
      const h = mount.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', onControlStart);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      shadowTex.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [sceneType]);

  if (webglError) {
    return (
      <div className="relative flex flex-col items-center justify-center w-full h-80 sm:h-96 bg-[#F1EBE1] rounded-xl border border-[#E5DDD0] p-6 text-center">
        <AlertTriangle className="w-8 h-8 text-[#B45309] mb-3" />
        <p className="text-sm font-medium text-[#1E1B18]">
          Trình duyệt hiện chưa hỗ trợ WebGL cho góc nhìn 3D tương tác.
        </p>
        <p className="text-xs text-[#5C534A] mt-1">{caption}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-80 sm:h-[420px] rounded-xl overflow-hidden border border-[#E5DDD0] bg-[#F4EFE6]">
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={caption}
      />

      {/* Top minimal caption label (solid surface, no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span className="inline-block bg-[#FAF7F2]/95 border border-[#E5DDD0] px-3 py-1 rounded-lg text-xs font-medium text-[#1E1B18] truncate max-w-[80%]">
          {caption}
        </span>
        <span className="hidden sm:inline-block bg-[#FAF7F2]/95 border border-[#E5DDD0] px-2.5 py-1 rounded-lg text-[11px] font-medium text-[#5C534A] whitespace-nowrap">
          Kéo để xoay 360° · Cuộn để thu phóng
        </span>
      </div>

      {/* Unified Bottom Control Dock */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#FAF7F2]/95 border border-[#E5DDD0] px-2.5 py-1.5 rounded-xl shadow-sm max-w-[94%]">
        <button
          type="button"
          onClick={() => applyPreset('overview')}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            preset === 'overview'
              ? 'bg-[#5B21B6] text-white'
              : 'text-[#5C534A] hover:text-[#1E1B18] hover:bg-[#F1EBE1]'
          }`}
        >
          Toàn cảnh
        </button>
        <button
          type="button"
          onClick={() => applyPreset('closeup')}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            preset === 'closeup'
              ? 'bg-[#5B21B6] text-white'
              : 'text-[#5C534A] hover:text-[#1E1B18] hover:bg-[#F1EBE1]'
          }`}
        >
          Cận cảnh
        </button>
        <button
          type="button"
          onClick={() => applyPreset('aerial')}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            preset === 'aerial'
              ? 'bg-[#5B21B6] text-white'
              : 'text-[#5C534A] hover:text-[#1E1B18] hover:bg-[#F1EBE1]'
          }`}
        >
          <span className="inline-flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            Từ trên
          </span>
        </button>

        <span className="w-px h-4 bg-[#E5DDD0] mx-0.5 shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setAutoRotate((prev) => !prev)}
          className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#1E1B18] hover:bg-[#F1EBE1] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer"
          title={autoRotate ? 'Tạm dừng xoay' : 'Tự động xoay 360°'}
        >
          {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{autoRotate ? 'Dừng xoay' : 'Tự xoay'}</span>
        </button>

        <button
          type="button"
          onClick={() => applyPreset('overview')}
          className="p-1.5 rounded-lg text-[#5C534A] hover:text-[#1E1B18] hover:bg-[#F1EBE1] transition-colors shrink-0 cursor-pointer"
          title="Đặt lại góc nhìn"
          aria-label="Đặt lại góc nhìn"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
