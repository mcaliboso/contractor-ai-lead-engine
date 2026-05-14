import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import EmergencyBanner from "@/components/public/EmergencyBanner";
import ChatWidget from "@/components/chat/ChatWidget";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <EmergencyBanner />
      <Header />
      <main>{children}</main>
      <Footer />
      <ChatWidget />
    </>
  );
}
