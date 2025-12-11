export default function VideoSection() {
  return (
    <section id="video" className="py-20 bg-linear-to-b from-blue-50/40 to-white">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-800 mb-8">
        Хэрэглэх Зааврын Видео
      </h2>

      <div className="max-w-4xl mx-auto px-4">
        <div className="relative w-full pb-[56.25%] rounded-3xl overflow-hidden shadow-xl border border-gray-200">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/YOUTUBE_VIDEO_ID"
            title="Tutorial Video"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
