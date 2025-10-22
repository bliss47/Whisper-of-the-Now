function App() {
  const [currentPage, setCurrentPage] = React.useState('home');
  const [menuOpen, setMenuOpen] = React.useState(false);

  const NavBar = () => (
    <nav className="bg-white shadow-sm fixed w-full top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-serif text-blue-600 cursor-pointer" onClick={() => setCurrentPage('home')}>
            Whispers of the Now
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <button onClick={() => setCurrentPage('home')} className={`${currentPage === 'home' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-500 transition`}>Home</button>
            <button onClick={() => setCurrentPage('about')} className={`${currentPage === 'about' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-500 transition`}>About</button>
            <button onClick={() => setCurrentPage('blog')} className={`${currentPage === 'blog' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-500 transition`}>Blog</button>
            <button onClick={() => setCurrentPage('book')} className={`${currentPage === 'book' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-500 transition`}>The Book</button>
            <button onClick={() => setCurrentPage('contact')} className={`${currentPage === 'contact' ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-500 transition`}>Contact</button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-600">
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <button onClick={() => { setCurrentPage('home'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-blue-50 rounded">Home</button>
            <button onClick={() => { setCurrentPage('about'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-blue-50 rounded">About</button>
            <button onClick={() => { setCurrentPage('blog'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-blue-50 rounded">Blog</button>
            <button onClick={() => { setCurrentPage('book'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-blue-50 rounded">The Book</button>
            <button onClick={() => { setCurrentPage('contact'); setMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-blue-50 rounded">Contact</button>
          </div>
        )}
      </div>
    </nav>
  );

  const Footer = () => (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-600 text-sm">
            © 2025 Whispers of the Now. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <a href="https://www.tiktok.com/@tonyvanzina" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-500 transition" title="TikTok">
              <i className="fab fa-tiktok text-2xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-500 transition" title="Facebook">
              <i className="fab fa-facebook text-2xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-500 transition" title="Twitter">
              <i className="fab fa-twitter text-2xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-500 transition" title="Instagram">
              <i className="fab fa-instagram text-2xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-500 transition" title="LinkedIn">
              <i className="fab fa-linkedin text-2xl"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );

  const HomePage = () => (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-50 to-green-50 py-20 md:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-800 mb-4 leading-tight">
                Whispers of the Now
              </h1>
              <p className="text-2xl md:text-3xl text-blue-600 mb-6 font-light italic">
                An Unfinished Story of a Stroke Recovery
              </p>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 italic">
                "Every setback is a setup for a comeback. My stroke wasn't the end—it was a new beginning."
              </p>
              <button 
                onClick={() => setCurrentPage('about')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-medium transition transform hover:scale-105 shadow-lg"
              >
                Read My Story
              </button>
            </div>
            <div className="flex-1">
              <img 
                src="https://cdn.abacus.ai/images/c9db9aaa-b3f9-4c05-b155-9d339ebdd153.png"
                alt="4:44 - A moment in time"
                className="w-full h-80 md:h-96 object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-serif text-center text-gray-800 mb-12">
          A Journey of Healing & Hope
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer" onClick={() => setCurrentPage('about')}>
            <div className="text-blue-500 text-4xl mb-4">
              <i className="fas fa-heart"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">My Story</h3>
            <p className="text-gray-600">Discover the journey from stroke survivor to author, and the lessons learned along the way.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer" onClick={() => setCurrentPage('blog')}>
            <div className="text-green-500 text-4xl mb-4">
              <i className="fas fa-book-open"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Life Lessons</h3>
            <p className="text-gray-600">Read reflections on resilience, gratitude, and finding meaning in life's challenges.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer" onClick={() => setCurrentPage('book')}>
            <div className="text-purple-500 text-4xl mb-4">
              <i className="fas fa-book"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">The Book</h3>
            <p className="text-gray-600">A comprehensive guide to recovery, hope, and rediscovering life after stroke.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-8 text-center">About Me</h1>
      
      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-8">
        <div className="flex justify-center mb-8">
          <img 
            src="https://cdn.abacus.ai/images/c9db9aaa-b3f9-4c05-b155-9d339ebdd153.png"
            alt="4:44 - A moment in time"
            className="w-64 h-64 object-cover rounded-full shadow-xl"
          />
        </div>

        <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-clock text-blue-500 mr-3"></i>
              Before the Stroke
            </h2>
            <p className="pl-10">
              [Add your uncle's story about his life before the stroke — his career, passions, family, and daily life. This section will paint a picture of who he was before this life-changing event.]
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-heartbeat text-red-500 mr-3"></i>
              The Turning Point
            </h2>
            <p className="pl-10">
              [Describe the stroke experience and the immediate aftermath — the challenges, fears, and the beginning of the recovery journey.]
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-seedling text-green-500 mr-3"></i>
              Life After & The Mission
            </h2>
            <p className="pl-10">
              [Share the recovery process, the lessons learned, and what inspired him to write this book. Explain his mission to help others facing similar challenges and spread hope.]
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const BlogPage = () => {
    const blogPosts = [
      { id: 1, title: 'Finding Gratitude in Small Victories', category: 'Reflections', date: 'March 15, 2025' },
      { id: 2, title: 'The Power of Patience in Recovery', category: 'Lessons', date: 'March 10, 2025' },
      { id: 3, title: 'Rebuilding Strength, One Day at a Time', category: 'Recovery', date: 'March 5, 2025' },
      { id: 4, title: 'What Stroke Taught Me About Love', category: 'Reflections', date: 'February 28, 2025' },
      { id: 5, title: 'Embracing the New Normal', category: 'Lessons', date: 'February 20, 2025' },
      { id: 6, title: 'The Role of Family in Healing', category: 'Recovery', date: 'February 15, 2025' },
    ];

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4 text-center">Life Lessons & Reflections</h1>
        <p className="text-xl text-gray-600 text-center mb-12">Stories of resilience, hope, and healing</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <div key={post.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden cursor-pointer transform hover:scale-105">
              <div className="h-48 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
                <i className="fas fa-image text-6xl text-gray-300"></i>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-500">{post.date}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3 leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  [Brief excerpt or introduction to the blog post will go here. This gives readers a preview of what to expect...]
                </p>
                <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center">
                  Read More <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const BookPage = () => (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-12 text-center">The Book</h1>

      <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-3xl shadow-xl p-8 md:p-12">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-shrink-0">
            <div className="w-64 h-96 bg-white rounded-2xl shadow-2xl flex items-center justify-center">
              <div className="text-center text-gray-400 px-6">
                <i className="fas fa-book text-6xl mb-4"></i>
                <p className="text-lg font-serif text-gray-600 mb-2">Whispers of the Now</p>
                <p className="text-sm">Book Cover Placeholder</p>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-800 mb-4">
              Whispers of the Now
            </h2>
            <p className="text-xl text-gray-600 mb-6 italic">
              An Unfinished Story of a Stroke Recovery
            </p>
            
            <div className="space-y-4 text-gray-700 text-lg mb-8">
              <p>
                [Add book description here — what readers will learn, the key themes, and why this book matters. Describe the unique perspective and insights your uncle brings to the topic of stroke recovery and life transformation.]
              </p>
              <p>
                [Include any endorsements, key chapters, or special features of the book.]
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition shadow-lg">
                <i className="fas fa-shopping-cart mr-2"></i>
                Pre-Order Now
              </button>
              <button className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-full text-lg font-medium transition">
                <i className="fas fa-file-pdf mr-2"></i>
                Read Sample
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-300">
              <p className="text-sm text-gray-600">
                <strong>Available:</strong> Spring 2025 | <strong>Format:</strong> Hardcover, Paperback, eBook
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4 text-center">Get In Touch</h1>
      <p className="text-xl text-gray-600 text-center mb-12">
        I'd love to hear from you. Share your story or ask a question.
      </p>

      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
        <div className="mb-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
          <div className="flex items-center mb-3">
            <i className="fas fa-envelope text-blue-600 text-2xl mr-3"></i>
            <h3 className="text-xl font-semibold text-gray-800">Email Me Directly</h3>
          </div>
          <a href="mailto:tvanzina@icloud.com" className="text-blue-600 hover:text-blue-700 text-lg font-medium">
            tvanzina@icloud.com
          </a>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Your Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Subject</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="What's this about?"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Message</label>
            <textarea 
              rows="6"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Share your thoughts..."
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-medium transition shadow-lg"
          >
            <i className="fas fa-paper-plane mr-2"></i>
            Send Message
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-600 mb-4">Connect on social media:</p>
          <div className="flex justify-center space-x-6">
            <a href="https://www.tiktok.com/@tonyvanzina" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-500 transition" title="TikTok">
              <i className="fab fa-tiktok text-3xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-600 transition" title="Facebook">
              <i className="fab fa-facebook text-3xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-400 transition" title="Twitter">
              <i className="fab fa-twitter text-3xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-pink-600 transition" title="Instagram">
              <i className="fab fa-instagram text-3xl"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-700 transition" title="LinkedIn">
              <i className="fab fa-linkedin text-3xl"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <NavBar />
      <div className="pt-16">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'blog' && <BlogPage />}
        {currentPage === 'book' && <BookPage />}
        {currentPage === 'contact' && <ContactPage />}
      </div>
      <Footer />
    </div>
  );
}