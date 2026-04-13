import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import * as CANNON from "cannon-es";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Cinematic3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    // --- SETUP ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current,
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;

    // --- PHYSICS ---
    const world = new CANNON.World();
    world.gravity.set(0, -9.82, 0);

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00ffff, 2, 50);
    pointLight.position.set(5, 5, 5);
    pointLight.castShadow = true;
    scene.add(pointLight);

    // --- CUSTOM SHADER (Gooey/Organic) ---
    const vertexShader = `
      varying vec2 vUv;
      varying vec3 vPosition;
      uniform float uTime;
      
      void main() {
        vUv = uv;
        vPosition = position;
        vec3 pos = position;
        pos.x += sin(pos.y * 2.0 + uTime) * 0.2;
        pos.y += cos(pos.x * 2.0 + uTime) * 0.2;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const fragmentShader = `
      varying vec2 vUv;
      varying vec3 vPosition;
      uniform float uTime;
      
      void main() {
        vec3 color = vec3(0.0, vUv.y, 1.0);
        color.r = sin(uTime * 0.5) * 0.5 + 0.5;
        gl_FragColor = vec4(color, 0.8);
      }
    `;

    const shaderMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 }
      },
      transparent: true,
      side: THREE.DoubleSide
    });

    // --- MORPH TARGETS (Shape Keys) ---
    const morphGeometry = new THREE.BoxGeometry(2, 2, 2, 32, 32, 32);
    morphGeometry.morphAttributes.position = [];
    
    const positions = morphGeometry.attributes.position.array;
    const spherePositions = [];
    const twistPositions = [];

    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      const y = positions[i+1];
      const z = positions[i+2];

      // Target 1: Sphere
      const vec = new THREE.Vector3(x, y, z).normalize().multiplyScalar(1.5);
      spherePositions.push(vec.x, vec.y, vec.z);

      // Target 2: Twist
      const angle = y * 2.0;
      const tx = x * Math.cos(angle) - z * Math.sin(angle);
      const tz = x * Math.sin(angle) + z * Math.cos(angle);
      twistPositions.push(tx, y, tz);
    }

    morphGeometry.morphAttributes.position[0] = new THREE.Float32BufferAttribute(spherePositions, 3);
    morphGeometry.morphAttributes.position[1] = new THREE.Float32BufferAttribute(twistPositions, 3);

    const morphMesh = new THREE.Mesh(morphGeometry, shaderMaterial);
    morphMesh.position.set(0, 0, 0);
    scene.add(morphMesh);

    // --- PARTICLE SYSTEM (Galactic) ---
    const particlesCount = 10000;
    const particlePositions = new Float32Array(particlesCount * 3);
    const particleColors = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount; i++) {
      const i3 = i * 3;
      const radius = Math.random() * 10;
      const spinAngle = radius * 2;
      const branchAngle = (i % 3) * ((Math.PI * 2) / 3);

      const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.3 * radius;
      const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.3 * radius;
      const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.3 * radius;

      particlePositions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
      particlePositions[i3 + 1] = randomY;
      particlePositions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

      particleColors[i3] = 1.0;
      particleColors[i3 + 1] = Math.random();
      particleColors[i3 + 2] = 1.0;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particlesGeometry.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false
    });

    const galaxy = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(galaxy);

    // --- PHYSICS OBJECTS ---
    const sphereBody = new CANNON.Body({
      mass: 1,
      shape: new CANNON.Sphere(0.5),
      position: new CANNON.Vec3(0, 10, 0)
    });
    world.addBody(sphereBody);

    const sphereMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0x00ff00 })
    );
    scene.add(sphereMesh);

    const floorBody = new CANNON.Body({
      mass: 0,
      shape: new CANNON.Plane()
    });
    floorBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    world.addBody(floorBody);

    // --- INTERACTION (Raycasting) ---
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseDown = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(scene.children);

      if (intersects.length > 0) {
        gsap.to(intersects[0].object.scale, {
          x: 1.5, y: 1.5, z: 1.5,
          duration: 0.2,
          yoyo: true,
          repeat: 1
        });
      }
    };
    window.addEventListener("mousedown", onMouseDown);

    // --- SCROLL ANIMATION ---
    camera.position.set(0, 2, 10);
    
    ScrollTrigger.create({
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        
        // Camera Path
        camera.position.x = Math.sin(progress * Math.PI * 2) * 10;
        camera.position.z = Math.cos(progress * Math.PI * 2) * 10;
        camera.lookAt(0, 0, 0);

        // Morph Targets
        morphMesh.morphTargetInfluences![0] = progress < 0.5 ? progress * 2 : 1 - (progress - 0.5) * 2;
        morphMesh.morphTargetInfluences![1] = progress > 0.5 ? (progress - 0.5) * 2 : 0;
      }
    });

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      const deltaTime = clock.getDelta();

      // Update Physics
      world.step(1 / 60, deltaTime, 3);
      sphereMesh.position.copy(sphereBody.position as any);
      sphereMesh.quaternion.copy(sphereBody.quaternion as any);

      // Update Shaders
      shaderMaterial.uniforms.uTime.value = elapsedTime;

      // Update Particles
      galaxy.rotation.y = elapsedTime * 0.05;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // --- RESIZE ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousedown", onMouseDown);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full pointer-events-auto" />
    </div>
  );
}
