import "./globals.css";

export const metadata = {
  title: "KillerGraphics - Professional Video Editing Services",
  description: "Professional video editing services with fast delivery, online payments, and portfolio showcase. Upload your videos and get professional editing within 2-3 days.",
  keywords: "video editing, professional editing, video post-production, online video editing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
