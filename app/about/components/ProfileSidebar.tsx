import { GlassContainer } from "@/components/layout/GlassContainer";
import { Github, Twitter, Mail, Linkedin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function ProfileSidebar() {
    return (
        <div className="md:sticky md:top-24 space-y-6">
            <GlassContainer className="p-6 text-center space-y-6">
                <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-white/10 shadow-2xl">
                    {/* Placeholder for now, user can replace */}
                    <div className="w-full h-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 animate-gradient-xy" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-serif font-bold">HSPV</h1>
                    <p className="text-sm font-mono text-muted-foreground uppercase tracking-widest">
                        Digital Alchemist
                    </p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                    Crafting digital sanctuaries at the intersection of technology and spirituality.
                </p>

                <div className="flex justify-center gap-4 pt-4 border-t border-white/5">
                    <SocialLink href="https://github.com" icon={<Github size={18} />} />
                    <SocialLink href="https://twitter.com" icon={<Twitter size={18} />} />
                    <SocialLink href="mailto:hello@example.com" icon={<Mail size={18} />} />
                </div>
            </GlassContainer>

            <GlassContainer className="p-4 text-center">
                <p className="text-xs font-mono text-muted-foreground">
                    Based in The Ether
                    <br />
                    Local Time: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
            </GlassContainer>
        </div>
    );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="p-2 rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors duration-300"
            target="_blank"
            rel="noopener noreferrer"
        >
            {icon}
        </Link>
    );
}
