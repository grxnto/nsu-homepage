import FallingCards from '../components/cards';

export default function Home() {
  return (
    <div
      style={{
        position: 'relative',
        height: '100vh',
        overflow: 'hidden',
        background: '#b8b4a9ff',
      }}
    >
      <FallingCards />
      <h1
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(1rem, 10vw + 5vh, 7rem)', // scales with width and height
          color: '#f9f5f6ff',
          zIndex: 2,
          whiteSpace: 'nowrap',   // prevent wrapping
          textAlign: 'center',
          lineHeight: 1,          // no extra vertical spacing
        }}
      >
        Nikkei Student Union
      </h1>
    </div>

  );
}
