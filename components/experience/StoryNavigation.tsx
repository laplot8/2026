"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MotionControl, useMotion } from "./MotionProvider";

const chapterIds = ["beginning", "december-sky", "in-her-own-way", "kiran", "essence", "harder-to-describe", "dreamer", "finale"];
const menu: [string, string][] = [
  ["Beginning", "beginning"],
  ["December Sky", "december-sky"],
  ["In Her Own Way", "in-her-own-way"],
  ["Kiran", "kiran"],
  ["Essence", "essence"],
  ["Beyond Words", "harder-to-describe"],
  ["Dreams", "dreamer"],
  ["Finale", "finale"],
];
export function StoryNavigation() {
  const { reduced } = useMotion();
  const destination = useRef<string | null>(null);
  const openedScrollY = useRef(0);
  const focusFrame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(focusFrame.current), []);
  const [chapter, setChapter] = useState(0);
  const [visible, setVisible] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const sections = chapterIds.map(id => document.getElementById(id)!);
    let frame = 0;
    const update = () => {
      frame = 0;
      const entered = sections[0].getBoundingClientRect().top <= innerHeight * 0.85 || scrollY > 20 || (typeof location !== "undefined" && Boolean(location.hash));
      const footer = document.querySelector("footer")!.getBoundingClientRect();
      const door = document.getElementById("private-chapter")?.getBoundingClientRect();
      setVisible(entered && footer.top > innerHeight * .4 && (!door || door.top > innerHeight * .65));
      let index = 0;
      sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= innerHeight * .45) index = i; });
      setChapter(index);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(queue);
    observer.observe(document.getElementById("experience")!);
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, []);
  const close = () => { dialog.current?.close(); };
  return <>
    <div className="story-nav liquid-glass" data-visible={visible || open || undefined} data-final={chapter === 7 || undefined} inert={!visible && !open} aria-hidden={!visible && !open}>
      <a href="#top" className="nav-brand">For Kiran</a>
      <span className="chapter-count" aria-label={`Chapter ${chapter + 1} of 8`}>{String(chapter + 1).padStart(2, "0")} <span>/ 08</span></span>
      <button ref={trigger} type="button" aria-label="Open chapter menu" aria-expanded={open} aria-controls="chapter-menu" onClick={event => {
        event.preventDefault();
        event.stopPropagation();
        const currentY = window.scrollY;
        openedScrollY.current = currentY;
        dialog.current?.showModal();
        setOpen(true);
        if (window.scrollY !== currentY) {
          window.scrollTo({ top: currentY, behavior: "instant" });
        }
      }}>
        <span className="menu-lines" aria-hidden="true"><i /><i /></span>
      </button>
    </div>
    <div className="story-progress" aria-hidden="true" data-visible={visible || open || undefined}><i style={{ transform: `scaleY(${(chapter + 1) / 8})` }} /></div>
    <dialog ref={dialog} id="chapter-menu" className="chapter-menu liquid-glass" aria-labelledby="menu-title"
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)')).filter(element => element.tabIndex >= 0);
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }}
      onClose={() => {
        setOpen(false);
        setVisible(true);
        const id = destination.current;
        const restoreY = openedScrollY.current;
        destination.current = null;
        focusFrame.current = requestAnimationFrame(() => {
          if (id) {
            const target = document.getElementById(id);
            if (target) {
              history.pushState(null, "", `#${id}`);
              target.tabIndex = -1;
              target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
              target.focus({ preventScroll: true });
            }
          } else {
            trigger.current?.focus({ preventScroll: true });
            if (window.scrollY !== restoreY) {
              window.scrollTo({ top: restoreY, behavior: "instant" });
            }
          }
        });
      }}
      onClick={event => { if (event.target === event.currentTarget) { const r = event.currentTarget.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close(); } }}>
      <div className="menu-header"><p className="chapter-label" id="menu-title">THIRTEEN / The chapters</p><button type="button" onClick={close} aria-label="Close chapter menu">×</button></div>
      <nav aria-label="Story chapters">{menu.map(([label, id], i) => <a key={id} href={`#${id}`} aria-current={chapterIds[chapter] === id ? "location" : undefined} onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault(); destination.current = id; close();
      }}><span>0{i + 1}</span>{label}<span aria-hidden="true">↗</span></a>)}</nav>
      <div className="menu-footer"><MotionControl /><Link href="/cookies" onClick={close}>Privacy & storage ↗</Link></div>
      <p className="small muted">No sound. Just the story.</p>
    </dialog>
  </>;
}
