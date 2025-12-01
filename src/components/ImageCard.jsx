export default function ImageCard({ image }) {
  return (
    <div className="card">
      <img src={image.webformatURL} alt={image.tags} />
      <div className="overlay">📸 {image.user}</div>
    </div>
  );
}
