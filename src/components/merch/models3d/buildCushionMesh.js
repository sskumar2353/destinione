import * as THREE from 'three';

export function buildCushionMesh(baseHex, frontTexture, backTexture) {
  const group = new THREE.Group();

  const fabricMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(baseHex),
    roughness: 0.92,
    metalness: 0.02,
  });

  // Plush pillow geometry sculpted by bulging sphere-like BoxGeometry vertices
  const geom = new THREE.BoxGeometry(1.24, 1.24, 0.36, 24, 24, 8);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = x / 0.62;
    const ny = y / 0.62;
    const bulge = Math.max(0, 1 - (nx * nx * 0.55 + ny * ny * 0.55));
    const zSign = z >= 0 ? 1 : -1;
    pos.setZ(i, z + zSign * bulge * 0.14);
  }
  geom.computeVertexNormals();

  group.add(new THREE.Mesh(geom, fabricMat));

  // Front & back curved embroidery decals
  const frontDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(1.02, 1.02),
    new THREE.MeshBasicMaterial({ map: frontTexture, transparent: true, depthWrite: false })
  );
  frontDecal.position.set(0, 0, 0.325);
  group.add(frontDecal);

  const backDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(1.02, 1.02),
    new THREE.MeshBasicMaterial({ map: backTexture, transparent: true, depthWrite: false })
  );
  backDecal.position.set(0, 0, -0.325);
  backDecal.rotation.y = Math.PI;
  group.add(backDecal);

  return { group, fabricMat };
}
