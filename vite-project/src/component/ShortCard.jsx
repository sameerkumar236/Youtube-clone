const ShortCard = ({ videoId, title }) => {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-black snap-start">
      <iframe
        className="h-full w-full max-w-[420px]"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1`}
        title={title}
        allow="autoplay; fullscreen"
      />
    </div>
  );
};

export default ShortCard;
