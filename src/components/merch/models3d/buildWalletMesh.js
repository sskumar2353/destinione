import * as THREE from 'three';

export function buildWalletMesh(baseHex, frontTexture, backTexture) {
  const group = new THREE.Group();

  const leatherMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(baseHex),
    roughness: 0.62,
    metalness: 0.08,
  });

  const stitchMat = new THREE.MeshStandardMaterial({
    color: 0xd99b26,
    roughness: 0.4,
    metalness: 0.55,
  });

  const walletShape = new THREE.Shape();
  const w = 0.72;
  const h = 0.52;
  const r = 0.06;
  walletShape.moveTo(-w + r, -h);
  walletShape.lineTo(w - r, -h);
  walletShape.quadraticCurveTo(w, -h, w, -h + r);
  walletShape.lineTo(w, h - r);
  walletShape.quadraticCurveTo(w, h, w - r, h);
  walletShape.lineTo(-w + r, h);
  walletShape.quadraticCurveTo(-w, h, -w, h - r);
  walletShape.lineTo(-w, -h + r);
  walletShape.quadraticCurveTo(-w, -h, -w + r, -h);

  const bodyGeom = new THREE.ExtrudeGeometry(walletShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 4,
  });
  bodyGeom.translate(0, 0, -0.07);
  group.add(new THREE.Mesh(bodyGeom, leatherMat));

  // Brass corner clasp detail
  const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.2), stitchMat);
  clasp.position.set(0.62, 0, 0);
  group.add(clasp);

  // Subtle top stitch spine
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.0, 0.195), leatherMat);
  spine.position.set(0, 0, 0);
  group.add(spine);

  const frontDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(1.26, 0.88),
    new THREE.MeshBasicMaterial({ map: frontTexture, transparent: true, depthWrite: false })
  );
  frontDecal.position.set(0, 0, 0.098);
  group.add(frontDecal);

  const backDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(1.26, 0.88),
    new THREE.MeshBasicMaterial({ map: backTexture, transparent: true, depthWrite: false })
  );
  backDecal.position.set(0, 0, -0.098);
  backDecal.rotation.y = Math.PI;
  group.add(backDecal);

  return { group, fabricMat: leatherMat };
}
