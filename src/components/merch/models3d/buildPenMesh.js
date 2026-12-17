import * as THREE from 'three';

export function buildPenMesh(baseHex, barrelTexture) {
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(baseHex),
    roughness: 0.35,
    metalness: 0.45,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd99b26,
    roughness: 0.24,
    metalness: 0.88,
  });

  // Main barrel (oriented horizontally along X so text reads naturally left-to-right)
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.45, 36), bodyMat);
  barrel.rotation.z = Math.PI / 2;
  group.add(barrel);

  // Tapered front cone & writing tip
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.11, 0.34, 32), goldMat);
  cone.rotation.z = Math.PI / 2;
  cone.position.x = 0.895;
  group.add(cone);

  const nib = new THREE.Mesh(new THREE.SphereGeometry(0.025, 16, 16), goldMat);
  nib.position.x = 1.07;
  group.add(nib);

  // Gold center band & end finial
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.116, 0.116, 0.06, 32), goldMat);
  band.rotation.z = Math.PI / 2;
  band.position.x = -0.1;
  group.add(band);

  const capEnd = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.16, 32), goldMat);
  capEnd.rotation.z = Math.PI / 2;
  capEnd.position.x = -0.8;
  group.add(capEnd);

  // Pocket clip
  const clip = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.025, 0.04), goldMat);
  clip.position.set(-0.46, 0.13, 0);
  group.add(clip);

  // Curved decal wrap facing viewer on barrel
  const decalWrap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.114, 0.114, 1.18, 32, 1, true, -0.7, 1.4),
    new THREE.MeshBasicMaterial({ map: barrelTexture, transparent: true, depthWrite: false })
  );
  decalWrap.rotation.z = Math.PI / 2;
  decalWrap.rotation.x = Math.PI * 0.5;
  decalWrap.position.x = 0.08;
  group.add(decalWrap);

  group.rotation.z = -0.18;
  return { group, fabricMat: bodyMat };
}
