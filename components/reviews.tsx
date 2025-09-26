const reviews = [
  {
    name: "Sarah Johnson",
    role: "Web Developer",
    content:
      "This favicon generator is amazing! The zero border radius design looks so modern and the ZIP download with HTML code saves me tons of time.",
    rating: 5,
  },
  {
    name: "Mike Chen",
    role: "UI/UX Designer",
    content:
      "Love the dark mode and responsive design. The drag and drop interface is intuitive and the generated favicons are perfect quality.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Frontend Developer",
    content:
      "Best favicon generator I have used. All the formats I need in one download, plus the readme file with implementation code is super helpful.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Startup Founder",
    content:
      "Simple, fast, and professional. Generated favicons for my entire product suite in minutes. The quality is outstanding.",
    rating: 5,
  },
  {
    name: "Lisa Wang",
    role: "Digital Agency Owner",
    content:
      "We use this for all our client projects. The consistent quality and comprehensive format support makes it our go-to tool.",
    rating: 5,
  },
  {
    name: "Alex Thompson",
    role: "Full Stack Developer",
    content:
      "The animated interface and smooth user experience make favicon generation actually enjoyable. Great attention to detail.",
    rating: 5,
  },
]

export function Reviews() {
  return (
    <div className="container mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">What Users Say</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Trusted by developers and designers worldwide</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <div key={index} className="p-6 bg-card border hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-muted-foreground mb-4 leading-relaxed">"{review.content}"</p>
            <div>
              <div className="font-semibold">{review.name}</div>
              <div className="text-sm text-muted-foreground">{review.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
