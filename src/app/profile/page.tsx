export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <div className="h-24 w-24 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-2xl font-bold text-muted-foreground">NS</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Nitish S
          </h1>
          <p className="text-muted-foreground">nitish.s@example.com</p>
        </div>

        <div className="space-y-6">
          <div className="bg-card border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Profile Information
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue="Nitish S"
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-foreground"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  type="email"
                  defaultValue="nitish.s@example.com"
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-foreground"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">
                  Bio
                </label>
                <textarea
                  defaultValue="Event organizer and community builder passionate about bringing people together."
                  rows={3}
                  className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-foreground"
                />
              </div>
            </div>
            <button className="mt-4 inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
              Save Changes
            </button>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Event Statistics
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">12</p>
                <p className="text-sm text-muted-foreground">Events Created</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">1,234</p>
                <p className="text-sm text-muted-foreground">Total Attendees</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
