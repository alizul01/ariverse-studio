import { reader } from "../../../lib/keystatic";
import PageHeader from "../../components/ui/PageHeader";
import GamesExplorer from "../../components/games/GamesExplorer";

import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Studio Portfolio",
    description: "Browse original games, client and community projects, and in-house tools from Ariverse Studio.",
    alternates: {
        canonical: "/games",
    },
    openGraph: {
        title: "Studio Portfolio | Ariverse Studio",
        description: "Browse original games, client and community projects, and in-house tools from Ariverse Studio.",
        url: "https://ariversestudio.com/games",
        images: ["/images/placeholders/games-header.jpg"],
    },
    twitter: {
        card: "summary_large_image",
        title: "Studio Portfolio | Ariverse Studio",
        description: "Explore Ariverse Studio’s games, client work, and studio tools.",
        images: ["/images/placeholders/games-header.jpg"],
    },
};

export default async function GamesPage() {
    const games = await reader.collections.games.all();
    const gameCards = games.map((game) => ({
        slug: game.slug,
        title: game.entry.title,
        projectType: game.entry.projectType,
        description: game.entry.description,
        coverImage: game.entry.coverImage || "/images/placeholders/game-cover.jpg",
        platforms: [...game.entry.platforms],
        engine: game.entry.engine,
        genre: game.entry.genre,
        language: game.entry.language,
        status: game.entry.status,
        releaseDate: game.entry.releaseDate || null,
        websiteUrl: game.entry.websiteUrl || "",
        wishlistUrl: game.entry.wishlistUrl || "",
        demoUrl: game.entry.demoUrl || "",
        downloadUrl: game.entry.downloadUrl || "",
    }));

    return (
        <div className="pb-40">
            <PageHeader
                title="Studio Portfolio"
                description="Explore original games, projects built with clients and communities, and tools we develop in-house."
                breadcrumbs={[{ label: "Games", href: "/games" }]}
            />

            <div className="mx-auto mt-20 max-w-[1440px] px-4 md:px-6">
                <GamesExplorer games={gameCards} />
            </div>
        </div>
    );
}
