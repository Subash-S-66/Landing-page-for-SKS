export default function Contact() {
  return (
    <div className="pt-32 px-8 min-h-screen max-w-2xl mx-auto">
      <h1 className="font-clash text-5xl font-bold mb-8">Start a Project</h1>
      <p className="text-muted mb-12 text-lg">
        Ready to elevate your digital presence? Reach out to discuss your next big idea.
      </p>

      <form className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-muted">Name</label>
          <input type="text" className="w-full bg-surface border border-border rounded-lg p-4 text-primary outline-none focus:border-aurora-violet/50 transition-colors" placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-muted">Email</label>
          <input type="email" className="w-full bg-surface border border-border rounded-lg p-4 text-primary outline-none focus:border-aurora-cyan/50 transition-colors" placeholder="john@example.com" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-muted">Message</label>
          <textarea className="w-full bg-surface border border-border rounded-lg p-4 text-primary outline-none focus:border-aurora-rose/50 transition-colors min-h-[150px]" placeholder="Tell us about your project..."></textarea>
        </div>
        <button className="bg-primary text-background font-medium py-4 px-8 rounded-lg w-full hover:bg-white/90 transition-colors">
          Send Message
        </button>
      </form>
    </div>
  );
}