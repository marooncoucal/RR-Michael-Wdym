import { useRef, useEffect } from "react";
import * as THREE from "three";

export default function CornerSphere() {
  const containerRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Lights
    const light = new THREE.DirectionalLight(0xffffff, 0.5);
    light.decay = 0.5;
    light.position.set(0, 0, 1);
    scene.add(light);

    const ambientLight = new THREE.AmbientLight(0xd3d3d3);
    scene.add(ambientLight);

    // Sphere
    const sphereGeometry = new THREE.SphereGeometry(4, 64, 64);
    const sphereMaterial = new THREE.MeshStandardMaterial({
      color: 0xFF005B,
      metalness: 0.5,
      roughness: 0.5,
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(sphere);

    // Raycaster for click detection
    const raycaster = new THREE.Raycaster();

    // Resize handler
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Mouse tracking
    const handleMouseMove = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Your list of links
    const links = [
      "https://shelby.cool/vases/",
      "https://monstermash.zone/",
      "https://drajmarsh.bitbucket.io/supershapes.html",
      "https://stl.garden/",
      "https://www.lincoln3dscans.co.uk/",
    ];

    const handleClick = (event) => {
      // Convert click coordinates to normalized device coordinates
      const mouse = new THREE.Vector2();
      mouse.x = (event.clientX / renderer.domElement.clientWidth) * 2 - 1;
      mouse.y = -(event.clientY / renderer.domElement.clientHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      const intersects = raycaster.intersectObject(sphere);
      if (intersects.length > 0) {
        // Sphere was clicked -> pick a random link
        const randomLink = links[Math.floor(Math.random() * links.length)];
        window.open(randomLink, "_blank"); // open in new tab
      }
    };
    renderer.domElement.addEventListener("click", handleClick);

    // Animate loop
    const animate = () => {
      requestAnimationFrame(animate);

      const { x, y } = mouseRef.current;
      const vector = new THREE.Vector3(x, y, 0.5);
      vector.unproject(camera);
      const dir = vector.sub(camera.position).normalize();
      const distance = -camera.position.z / dir.z;
      const pos = camera.position.clone().add(dir.multiplyScalar(distance));

      // Smooth light movement
      const targetPos = new THREE.Vector3(pos.x, pos.y, pos.z + 2);
      light.position.lerp(targetPos, 0.1);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      renderer.domElement.removeEventListener("click", handleClick);
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "60px",
        height: "60px",
        position: "fixed",
        cursor: "pointer", // show pointer to indicate clickability
        zIndex: "10",
        left: "15px",
        top: "80px",
      }}
    />
  );
}