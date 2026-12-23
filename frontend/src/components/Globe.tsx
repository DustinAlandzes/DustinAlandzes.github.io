'use client';

import React, { useEffect, useRef } from "react";

/**
 * Dotted globe + ring. A static SVG is always rendered. three.js is imported
 * only when the globe nears the viewport, and never under prefers-reduced-motion.
 * If WebGL or the import fails, the SVG stays.
 */
export default function Globe(): React.JSX.Element {
    const box = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = box.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let stop: (() => void) | undefined;
        let cancelled = false;

        const start = async () => {
            try {
                const THREE = await import("three");
                if (cancelled) return;
                const cv = document.createElement("canvas");
                const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "low-power" });
                el.appendChild(cv);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
                const scene = new THREE.Scene();
                const cam = new THREE.PerspectiveCamera(35, 1, .1, 50);
                cam.position.z = 5;
                const color = () => new THREE.Color(getComputedStyle(el).color);

                const N = 420, pos = new Float32Array(N * 3);
                for (let i = 0; i < N; i++) {
                    const y = 1 - 2 * (i + .5) / N, q = Math.sqrt(1 - y * y), a = i * 2.399963;
                    pos.set([Math.cos(a) * q * 1.2, y * 1.2, Math.sin(a) * q * 1.2], i * 3);
                }
                const pg = new THREE.BufferGeometry();
                pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
                const dots = new THREE.Points(pg, new THREE.PointsMaterial({ color: color(), size: .045, transparent: true, opacity: .8 }));
                const ringPts = Array.from({ length: 97 }, (_, i) => {
                    const a = i / 96 * Math.PI * 2;
                    return new THREE.Vector3(Math.cos(a) * 1.5, 0, Math.sin(a) * 1.5);
                });
                const ring = new THREE.Line(new THREE.BufferGeometry().setFromPoints(ringPts), new THREE.LineBasicMaterial({ color: color(), transparent: true, opacity: .55 }));
                const globe = new THREE.Group();
                globe.add(dots, ring);
                scene.add(globe);

                const resize = () => {
                    renderer.setSize(cv.clientWidth, cv.clientHeight, false);
                    cam.aspect = cv.clientWidth / cv.clientHeight;
                    cam.updateProjectionMatrix();
                };
                resize();
                window.addEventListener("resize", resize);

                let targetX = 0, targetY = 0;
                const onPointerMove = (event: PointerEvent) => {
                    if (event.pointerType === "touch") return;
                    const rect = el.getBoundingClientRect();
                    if (!rect.width || !rect.height) return;
                    targetY = ((event.clientX - rect.left) / rect.width - .5) * .5;
                    targetX = ((event.clientY - rect.top) / rect.height - .5) * .5;
                };
                const onPointerLeave = () => { targetX = 0; targetY = 0; };
                el.addEventListener("pointermove", onPointerMove);
                el.addEventListener("pointerleave", onPointerLeave);

                // Follow theme changes (data-theme attribute set by the toggle or the system scheme).
                const recolor = () => { dots.material.color = color(); ring.material.color = color(); };
                const mo = new MutationObserver(() => setTimeout(recolor, 60));
                mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

                let visible = true, raf = 0, lastFrame = 0;
                const onVis = () => { visible = !document.hidden };
                document.addEventListener("visibilitychange", onVis);
                const frame = (t: number) => {
                    if (visible) {
                        const s = t / 1000, spin = .12;
                        const ease = 1 - Math.exp(-Math.min((t - lastFrame) / 1000, .1) * 7);
                        globe.rotation.x += (targetX - globe.rotation.x) * ease;
                        globe.rotation.y += (targetY - globe.rotation.y) * ease;
                        dots.rotation.y = s * spin; dots.rotation.x = s * spin * .4;
                        ring.rotation.x = .5; ring.rotation.z = s * .1;
                        renderer.render(scene, cam);
                    }
                    lastFrame = t;
                    raf = requestAnimationFrame(frame);
                };
                raf = requestAnimationFrame(frame);
                el.classList.add("live");

                stop = () => {
                    cancelAnimationFrame(raf);
                    window.removeEventListener("resize", resize);
                    el.removeEventListener("pointermove", onPointerMove);
                    el.removeEventListener("pointerleave", onPointerLeave);
                    document.removeEventListener("visibilitychange", onVis);
                    mo.disconnect();
                    renderer.dispose(); pg.dispose();
                    cv.remove();
                    el.classList.remove("live");
                };
            } catch { /* WebGL or chunk unavailable: the SVG stays */ }
        };

        const io = new IntersectionObserver(entries => {
            if (entries.some(e => e.isIntersecting)) { io.disconnect(); start(); }
        });
        io.observe(el);

        return () => { cancelled = true; io.disconnect(); stop?.(); };
    }, []);

    return <span className={"globe"} ref={box} aria-hidden={"true"}>
        <svg viewBox={"0 0 100 100"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"}>
            <circle cx={50} cy={50} r={36} strokeWidth={2.2} strokeDasharray={"0.1 3.4"} />
            <ellipse cx={50} cy={50} rx={46} ry={14} strokeWidth={0.8} transform={"rotate(-18 50 50)"} />
        </svg>
    </span>
}
