import * as THREE from 'three';

export function buildTShirtMesh(baseHex, frontTexture, sleeveTexture, backTexture) {
  const group = new THREE.Group();

  const fabricMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(baseHex),
    roughness: 0.86,
    metalness: 0.04,
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(baseHex).offsetHSL(0, 0, -0.05),
    roughness: 0.9,
    metalness: 0.02,
  });

  // Sculpted torso silhouette extruded smoothly
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-0.46, -0.78);
  bodyShape.lineTo(0.46, -0.78);
  bodyShape.lineTo(0.48, 0.16);
  bodyShape.lineTo(0.56, 0.52);
  bodyShape.quadraticCurveTo(0.32, 0.64, 0.18, 0.66);
  bodyShape.quadraticCurveTo(0, 0.52, -0.18, 0.66);
  bodyShape.quadraticCurveTo(-0.32, 0.64, -0.56, 0.52);
  bodyShape.lineTo(-0.48, 0.16);
  bodyShape.closePath();

  const torsoGeom = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 5,
  });
  torsoGeom.translate(0, 0, -0.14);
  const torsoMesh = new THREE.Mesh(torsoGeom, fabricMat);
  group.add(torsoMesh);

  // Crew neck collar ring
  const collarGeom = new THREE.TorusGeometry(0.19, 0.032, 14, 32, Math.PI * 1.15);
  const collarMesh = new THREE.Mesh(collarGeom, trimMat);
  collarMesh.rotation.set(Math.PI * 0.45, 0, Math.PI * 0.92);
  collarMesh.position.set(0, 0.63, 0.01);
  group.add(collarMesh);

  // Left & Right sleeves
  const sleeveGeom = new THREE.CylinderGeometry(0.15, 0.17, 0.46, 24);
  const leftSleeve = new THREE.Mesh(sleeveGeom, fabricMat);
  leftSleeve.position.set(-0.66, 0.36, 0);
  leftSleeve.rotation.z = -0.82;
  group.add(leftSleeve);

  const rightSleeve = new THREE.Mesh(sleeveGeom, fabricMat);
  rightSleeve.position.set(0.66, 0.36, 0);
  rightSleeve.rotation.z = 0.82;
  group.add(rightSleeve);

  // Subtle stitched pocket outline on front-left chest (viewer's right)
  const pocketGeom = new THREE.PlaneGeometry(0.22, 0.24);
  const pocketMesh = new THREE.Mesh(
    pocketGeom,
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(baseHex).offsetHSL(0, 0, 0.03),
      roughness: 0.88,
      transparent: true,
      opacity: 0.55,
    })
  );
  pocketMesh.position.set(0.22, 0.24, 0.181);
  group.add(pocketMesh);

  // Front print canvas plane
  const frontDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 1.12),
    new THREE.MeshBasicMaterial({ map: frontTexture, transparent: true, depthWrite: false })
  );
  frontDecal.position.set(0, -0.05, 0.185);
  group.add(frontDecal);

  // Full Back print canvas plane
  const backDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 1.12),
    new THREE.MeshBasicMaterial({ map: backTexture, transparent: true, depthWrite: false })
  );
  backDecal.position.set(0, -0.05, -0.185);
  backDecal.rotation.y = Math.PI;
  group.add(backDecal);

  // Right Arm sleeve outer decal
  const sleeveDecal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.165, 0.178, 0.34, 24, 1, true, -0.8, 1.6),
    new THREE.MeshBasicMaterial({ map: sleeveTexture, transparent: true, depthWrite: false })
  );
  sleeveDecal.position.set(0.66, 0.36, 0);
  sleeveDecal.rotation.z = 0.82;
  sleeveDecal.rotation.y = Math.PI * 0.5;
  group.add(sleeveDecal);

  return { group, fabricMat, trimMat };
}
