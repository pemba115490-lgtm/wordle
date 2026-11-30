
export default function Tile({ letter, status }) {
  // We build the CSS class name dynamically. Every tile gets the base "tile"
  // class. If it has a status (green/yellow/grey), we append that too, e.g.
  // "tile correct". The .trim() removes the trailing space when status is empty.
  const className = `tile ${status ? status : ''}`.trim();

  return <div className={className}>{letter}</div>;
}