"use client";

import { useEffect, useState } from "react";
import styles from "./legal.module.css";

interface Item {
  id: string;
  text: string;
}

/** Builds "On this page" from the <h2> headings of the element with the given id. */
export default function TableOfContents({ targetId }: { targetId: string }) {
  const [items, setItems] = useState<Item[]>([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLHeadingElement>(`#${targetId} > h2`));
    headings.forEach((heading, index) => {
      if (!heading.id) {
        const slug = (heading.textContent ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        heading.id = slug || `section-${index + 1}`;
      }
    });

    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = headings.filter((heading) => heading.getBoundingClientRect().top < 160);
      const current = atBottom ? headings.at(-1) : (passed.at(-1) ?? headings[0]);
      setActiveId(current?.id ?? "");
    };

    const frame = requestAnimationFrame(() => {
      setItems(headings.map((heading) => ({ id: heading.id, text: heading.textContent ?? "" })));
      update();
    });
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [targetId]);

  return (
    <aside className={styles.toc}>
      {items.length > 1 && (
        <nav aria-label="On this page">
          <p>On this page</p>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={item.id === activeId ? styles.tocActive : ""}>
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </aside>
  );
}
