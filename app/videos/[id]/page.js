import RightSide from "@/component/RightSide";
import videoData from "@/data/videos.json";
import Image from "next/image";

// Next.js 15/16 এ params অবশ্যই async হতে হবে
export default async function VideoDetail({ params }) {
  // ১. params কে await করুন (এটিই আসল পরিবর্তন)
  const { id } = await params;

  // ২. JSON থেকে ভিডিওটি খুঁজুন
  const video = videoData.find((v) => v.videoURL.includes(id));

  const similarVideos = videoData.filter((videos) => {
    // বর্তমান ভিডিওটিকে লিস্ট থেকে বাদ দিন
    if (videos.videoURL === video.videoURL) return false;

    // বর্তমান ভিডিওর ক্যাটাগরির সাথে অন্য ভিডিওর ক্যাটাগরি ম্যাচ করান
    return video.categories.some((cat) => video.categories.includes(cat));
  });
  const videoId = video.videoURL.split("v=")[1]

  // ৩. ভিডিও না পাওয়া গেলে
  console.log(video.channelAvatar);
  if (!video) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-red-500">Video Not Found!</h1>
        <p>ID: {id}</p>
      </div>
    );
  }

  return (
    <main className="px-4 py-6 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <section className="lg:col-span-8">
            {/* <!-- Video --> */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black ring-1 ring-white/10">
              <iframe
                id="videoPlayer"
                className="w-full h-full"
                title="Video player"
                src={`https://www.youtube.com/embed/${videoId}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen=""
              ></iframe>
            </div>

            {/* <!-- Info --> */}
            <div className="mt-4">
              <h1
                id="videoTitle"
                className="text-lg sm:text-xl font-medium leading-snug"
              >
                {video.videoTitle}
              </h1>

              <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div id="videoMeta" className="text-sm text-gray-400">
                  <span id="viewCount">{video.views}</span>
                  <span className="mx-1">{video.description}</span>
                  <span id="publishTime">{video.publishedDate}</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center rounded-full border border-[#303030] overflow-hidden bg-[#1f1f1f]">
                    <button
                      className="px-4 py-2 flex items-center gap-2 hover:bg-[#262626] transition-colors"
                      type="button"
                      aria-label="Like"
                    >
                      <svg
                        className="w-5 h-5 text-gray-200"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9A2 2 0 0 0 19.68 9H14z"
                        ></path>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
                        ></path>
                      </svg>
                      <span
                        id="likeCount"
                        className="text-sm font-medium text-[#e5e5e5]"
                      >
                       {video.likes}
                      </span>
                    </button>
                    <div className="w-px h-8 bg-[#303030]"></div>
                    <button
                      className="px-4 py-2 flex items-center gap-2 hover:bg-[#262626] transition-colors"
                      type="button"
                      aria-label="Dislike"
                    >
                      <svg
                        className="w-5 h-5 text-gray-200"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7L2.34 12a2 2 0 0 0 1.98 3H10z"
                        ></path>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17 2h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"
                        ></path>
                      </svg>
                      <span
                        id="dislikeCount"
                        className="text-sm font-medium text-[#e5e5e5]"
                      >
                        {video.dislikes}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* <!-- Channel row --> */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Image
                    id="channelAvatar"
                    src={video.channelAvatar}
                    width={100}
                    height={100}
                    alt="GreatStack avatar"
                    className="w-10 h-10 rounded-full object-cover bg-[#262626] ring-1 ring-white/10 shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <p
                      id="channelTitle"
                      className="font-medium leading-tight truncate"
                    >
                      {video.channelName}
                    </p>
                    <p className="text-xs text-gray-400">Publisher</p>
                  </div>
                </div>
              </div>

              {/* <!-- Description --> */}
              <div className="mt-4">
                <div className="bg-[#1f1f1f] border border-[#262626] rounded-xl p-4">
                  <p
                    id="videoDescription"
                    className="text-sm text-gray-200 whitespace-pre-line line-clamp-3"
                  >
                    Categories: AI • Open Source • Agents • Technology
                  </p>
                  <button
                    id="toggleDescription"
                    className="mt-3 text-sm font-medium text-gray-300 hover:text-white"
                    type="button"
                  >
                    Show more
                  </button>
                </div>
              </div>
            </div>
          </section>
          <RightSide similarVideos={similarVideos}/>
        </div>
      </div>
    </main>
  );
}
