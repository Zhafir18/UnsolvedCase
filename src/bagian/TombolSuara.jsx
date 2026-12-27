import { aturSuara, bunyikan, useSuara } from '../suara.js';

export default function TombolSuara() {
  const nyala = useSuara();
  return (
    <button
      className="tombol-suara"
      aria-label={nyala ? 'Matikan suara' : 'Nyalakan suara'}
      onClick={() => {
        aturSuara(!nyala);
        bunyikan('klik');
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
        {nyala ? <path d="M16 8.5q3 3.5 0 7M18.5 6q5 6 0 12" /> : <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />}
      </svg>
    </button>
  );
}
