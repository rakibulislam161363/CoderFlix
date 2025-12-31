import Image from "next/image";
import Link from "next/link";

export default function RightSide({ similarVideos }) {
  console.log(similarVideos);
  return (
    // <!-- Similar Videos -->
    <aside className="lg:col-span-4">
      <h2 className="text-base font-medium mb-4">Similar videos</h2>
      <div id="similarVideos" className="space-y-3" aria-live="polite">
        {similarVideos.slice(0, 10).map((Videos, index) => {
          const videoId = Videos.videoURL.split("v=")[1];
          return (
            <Link
              key={index}
              href={`/videos/${videoId}`}
              className="group flex gap-3 rounded-xl hover:bg-white/5 transition-colors p-2 -m-2"
            >
              <div className="relative w-40 sm:w-44 aspect-video shrink-0 rounded-xl overflow-hidden bg-[#262626] ring-1 ring-white/5">
                <Image
                  src={Videos.thumbnailURL}
                  alt="How to Build an ENTIRE iPhone/Android App From Scratch (AI + No code) | Rork AI"
                  width={160}
                  height={50}
                  className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-black/0"></div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
                  {Videos.duration}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm leading-tight line-clamp-2 group-hover:text-[#e50914] transition-colors">
                  {Videos.videoTitle}
                </p>
                <p className="text-xs text-gray-400 mt-1 truncate">
                  {Videos.channelName}
                </p>
                <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                  <span>{Videos.views}</span>
                  <span>{Videos.description}</span>
                  <span>{Videos.publishedDate}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
