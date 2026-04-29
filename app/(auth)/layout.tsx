export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-hero-mesh flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-surface/40 backdrop-blur-[2px]"></div>
      <div className="relative z-10 w-full max-w-md">
        {children}
      </div>
    </div>
  );
}
