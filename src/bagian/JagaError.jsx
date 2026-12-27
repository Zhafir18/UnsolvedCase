import { Component } from 'react';

export default class JagaError extends Component {
  state = { rusak: false };

  static getDerivedStateFromError() {
    return { rusak: true };
  }

  render() {
    if (!this.state.rusak) return this.props.children;
    return (
      <main className="rusak" role="alert">
        <h1>Permainan berhenti mendadak</h1>
        <p>Catatan dan kasus yang sudah selesai tetap tersimpan.</p>
        <button className="tombol merah-isi" onClick={() => { window.location.hash = '/'; window.location.reload(); }}>Muat ulang</button>
      </main>
    );
  }
}
