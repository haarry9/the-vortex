import { ProfileSidebar } from "./components/ProfileSidebar";
import { AboutContent } from "./components/AboutContent";

export const metadata = {
    title: "About | The Vortex",
    description: "The digital sanctuary of a creative developer and mystic.",
};

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-24 pb-20 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[300px_1fr] gap-12">
                <aside>
                    <ProfileSidebar />
                </aside>
                <main>
                    <AboutContent />
                </main>
            </div>
        </div>
    );
}
