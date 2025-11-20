import Image from "next/image";

export default function Home() {
  const posts = [
    {
      id: 1,
      title: "Next.js로 블로그 만들기",
      excerpt:
        "Next.js의 새로운 기능들을 활용해서 개인 블로그를 만들어봤습니다.",
      date: "1일 전",
      category: "개발",
    },
    {
      id: 2,
      title: "Vercel로 배포하는 방법",
      excerpt:
        "GitHub와 연동해서 자동 배포 환경을 구축하는 과정을 정리했습니다.",
      date: "2일 전",
      category: "배포",
    },
    {
      id: 3,
      title: "Tailwind CSS 실전 활용기",
      excerpt:
        "유틸리티 기반 CSS 프레임워크로 빠르게 스타일링하는 팁을 공유합니다.",
      date: "3일 전",
      category: "디자인",
    },
  ];

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <header className='bg-white border-b'>
        <div className='max-w-4xl mx-auto px-6 py-8'>
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>
            Next.js를 활용한 개발 블로그
          </h1>
          <p className='text-gray-600'>Next.js와 함께하는 웹 개발 여정</p>
        </div>
      </header>

      {/* Main Content */}
      <main className='max-w-4xl mx-auto px-6 py-12'>
        {/* Posts List */}
        <div className='space-y-8'>
          {posts.map((post) => (
            <article
              key={post.id}
              className='bg-white rounded-lg border border-gray-200 p-8 hover:shadow-md transition'
            >
              <div className='flex items-center gap-3 mb-3'>
                <span className='text-sm font-medium text-blue-600'>
                  {post.category}
                </span>
                <span className='text-gray-400'>•</span>
                <time className='text-sm text-gray-500'>{post.date}</time>
              </div>

              <h2 className='text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition cursor-pointer'>
                {post.title}
              </h2>

              <p className='text-gray-600 leading-relaxed mb-4'>
                {post.excerpt}
              </p>

              <button className='text-blue-600 font-medium hover:text-blue-700 transition'>
                더 읽기 →
              </button>
            </article>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className='bg-white border-t mt-20'>
        <div className='max-w-4xl mx-auto px-6 py-8 text-center text-gray-600'>
          <p>© 2025 개발 블로그. Built with Next.js</p>
        </div>
      </footer>
    </div>
  );
}
