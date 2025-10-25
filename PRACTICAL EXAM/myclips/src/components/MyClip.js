export default function MyClip({ clip }) {
  return (
    <div className="clip-card">
      <img src={clip.start} alt="star" className="star-icon" />
      <h2>{clip.title}</h2>
      <p>{clip.description}</p>
      <video controls width="300">
        <source src={clip.source_clip} type="video/mp4" />
      </video>
    </div>
  );
}