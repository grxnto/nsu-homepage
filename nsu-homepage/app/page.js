import FallingCards from '../components/cards';

export default function Home() {
  return (
    <div style={{ position: 'relative', height: '100vh', overflow: 'hidden', background: '#000' }}>
      <FallingCards />
      <h1 style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: '4rem',
        color: 'white',
        zIndex: 2
      }}>
        Nikkei Student Union
      </h1>
    </div>
  );
}
