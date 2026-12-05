import styles from "./components.module.css";
import { MapPin } from "lucide-react";
import { getWorldMap } from "@/lib/world-map";

/** x / y are positions inside the map's 950 x 620 coordinate space. */
const WIDTH = 950;
const HEIGHT = 620;
const pins = [
  { id: 1, name: "Tamil Nadu, India", clients: "2+", x: 677, y: 299.5 },
  { id: 2, name: "Australia", clients: "1+", x: 789, y: 449.5 },
];

// Server component: the map is part of the page's HTML, so it needs no JavaScript to appear.
export default function GlobalPresenceSection() {
  const shapes = getWorldMap();
  const [from, to] = pins;

  return (
    <section className={styles.globalSection}>
      <div className="container">
        <div className={`${styles.sectionHeader} ${styles.reveal}`}>
          <h2 className={styles.sectionTitle}>Global Reach, Local Impact</h2>
          <p className={styles.sectionSubtitle}>
            Delivering cutting-edge solutions for clients across the globe.
          </p>
        </div>

        <div className={styles.mapContainer}>
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className={styles.mapSvg} role="img" aria-label="World map showing where our clients are">
            {shapes.map((shape, index) => (
              <path key={index} d={shape.d} transform={shape.transform} className={shape.isOverlay ? styles.mapOverlay : styles.mapLand} />
            ))}
            <path
              d={`M ${from.x} ${from.y} Q ${to.x + 40} ${from.y} ${to.x} ${to.y}`}
              className={styles.mapRoute}
            />
          </svg>

          {pins.map((pin) => (
            <div
              key={pin.id}
              className={styles.mapPin}
              style={{ left: `${(pin.x / WIDTH) * 100}%`, top: `${(pin.y / HEIGHT) * 100}%` }}
              tabIndex={0}
              aria-label={`${pin.name}: ${pin.clients} clients`}
            >
              <div className={styles.pinTooltip}>
                <strong>{pin.name}</strong>
                <div>{pin.clients} Clients</div>
              </div>
            </div>
          ))}
        </div>

        <ul className={styles.locationList}>
          {pins.map((pin) => (
            <li key={pin.id}>
              <MapPin size={16} aria-hidden="true" /> {pin.name} · {pin.clients} clients
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
