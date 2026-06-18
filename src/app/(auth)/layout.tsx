export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-krishi-rice dark:bg-krishi-dark-bg">
      {children}
    </div>
  );
}
