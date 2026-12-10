import PageHeader from "../../components/ui/PageHeader";
import FadeIn from "../../components/animations/FadeIn";
import StaggerContainer, { StaggerItem } from "../../components/animations/StaggerContainer";
import { reader } from "../../../lib/keystatic";
import { studioFacts } from "../../../lib/studio-facts";
import Image from "next/image";
import {
    CloudArrowDownIcon,
    InformationCircleIcon,
    Squares2X2Icon,
    ArrowDownTrayIcon
} from "@heroicons/react/24/outline";

export default async function PresskitPage() {
    const studioInfo = await reader.singletons.presskit.readOrThrow();
    const presskitDriveUrl = studioInfo.driveUrl;
    const pressAssets = studioInfo.assets;

    return (
        <div className="pb-40">
            <PageHeader
                title="Presskit"
                description="Everything you need to cover Ariverse Studio. High-res assets, studio facts, and media resources."
                breadcrumbs={[{ label: "Presskit", href: "/presskit" }]}
            />

            <div className="max-w-[1440px] mx-auto px-4 md:px-6">

                {/* 1. Global Download CTA */}
                <section className="mt-20">
                    <FadeIn>
                        <div className="relative group overflow-hidden rounded-[3rem] bg-[#250804] border border-[#61422D]/20 p-12 md:p-20 text-center">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#E2494B]/10 to-transparent pointer-events-none" />
                            <div className="absolute top-0 right-0 w-96 h-96 bg-[#E2494B]/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

                            <div className="relative z-10 max-w-2xl mx-auto">
                                <CloudArrowDownIcon className="w-16 h-16 text-[#E2494B] mx-auto mb-8 animate-bounce" />
                                <h2 className="text-3xl md:text-5xl font-black text-[#FCEBD7] tracking-tighter uppercase mb-6">
                                    Ariverse Studio Logo Kit
                                </h2>
                                <p className="text-[#FCEBD7]/60 text-lg mb-10">
                                    Find the official studio logos in our public Drive folder. Game media, coverage, and studio facts are linked below.
                                </p>
                                <a
                                    href={presskitDriveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-[#E2494B] text-[#FCEBD7] px-12 py-5 rounded-full font-black tracking-widest text-sm hover:scale-105 transition-transform shadow-[0_10px_40px_rgba(226,73,75,0.4)] uppercase"
                                >
                                    Open Logo Folder
                                </a>
                            </div>
                        </div>
                    </FadeIn>
                </section>

                {/* 2. Asset Universe & Studio Intel Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 py-32">

                    {/* Asset Universe (Left Col) */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-4 mb-12">
                            <div className="w-10 h-10 rounded-xl bg-[#E2494B]/10 border border-[#E2494B]/20 flex items-center justify-center text-[#E2494B]">
                                <Squares2X2Icon className="w-6 h-6" />
                            </div>
                            <h2 className="text-3xl font-bold text-foreground tracking-tighter uppercase">Asset Universe</h2>
                        </div>

                        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {pressAssets.map((asset, i) => (
                                <StaggerItem key={i} className="group bg-[#61422D]/5 border border-[#61422D]/20 rounded-3xl overflow-hidden hover:border-[#E2494B]/50 transition-all duration-500">
                                    <div className="h-48 relative overflow-hidden bg-[#250804]">
                                        <Image
                                            src={asset.thumbnail}
                                            alt={asset.title}
                                            fill
                                            className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#250804]/70 via-[#250804]/20 to-transparent" />
                                        <div className="absolute top-4 left-4">
                                            <span className="bg-[#250804]/80 backdrop-blur-md border border-[#FCEBD7]/10 text-[#FCEBD7] text-[10px] font-black px-3 py-1 rounded-md uppercase tracking-widest">
                                                {asset.type}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-8">
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-xl font-bold text-foreground group-hover:text-[#E2494B] transition-colors">{asset.title}</h3>
                                            {asset.fileSize && <span className="text-foreground/30 text-[10px] font-bold mt-1 uppercase">{asset.fileSize}</span>}
                                        </div>
                                        <p className="text-foreground/50 text-sm mb-8 leading-relaxed line-clamp-2">
                                            {asset.description}
                                        </p>
                                        {asset.downloadUrl && <a
                                            href={asset.downloadUrl}
                                            target={asset.downloadUrl.startsWith("https://") ? "_blank" : undefined}
                                            rel={asset.downloadUrl.startsWith("https://") ? "noopener noreferrer" : undefined}
                                            className="w-full flex items-center justify-center gap-3 bg-foreground/5 border border-foreground/10 text-foreground py-4 rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-[#E2494B] hover:border-[#E2494B] hover:text-[#FCEBD7] transition-all"
                                        >
                                            <ArrowDownTrayIcon className="w-4 h-4" /> Open {asset.title}
                                        </a>}
                                    </div>
                                </StaggerItem>
                            ))}
                        </StaggerContainer>
                    </div>

                    {/* Studio Intel (Right Col) */}
                    <aside id="studio-facts" className="scroll-mt-28">
                        <FadeIn>
                            <div className="bg-[#250804] border border-[#61422D]/20 rounded-[2.5rem] p-10 sticky top-32">
                                <div className="flex items-center gap-4 mb-10">
                                    <div className="w-10 h-10 rounded-xl bg-[#E2494B]/10 border border-[#E2494B]/20 flex items-center justify-center text-[#E2494B]">
                                        <InformationCircleIcon className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-[#FCEBD7] tracking-tighter uppercase">Studio Facts</h2>
                                </div>

                                <p className="mb-8 text-sm leading-relaxed text-[#FCEBD7]/70">{studioInfo.mission || studioFacts.summary}</p>
                                <div className="space-y-8">
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-black text-[#E2494B] tracking-[0.2em] uppercase">Founded</p>
                                        <p className="text-[#FCEBD7] font-bold text-lg">{studioInfo.foundingDate || studioFacts.founded}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-black text-[#E2494B] tracking-[0.2em] uppercase">Headquarters</p>
                                        <p className="text-[#FCEBD7] font-bold text-lg">{studioInfo.location || studioFacts.location}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-black text-[#E2494B] tracking-[0.2em] uppercase">Founder & CEO</p>
                                        <p className="text-[#FCEBD7] font-bold text-lg">{studioInfo.founder || studioFacts.founder}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-[10px] font-black text-[#E2494B] tracking-[0.2em] uppercase">Legal entity</p>
                                        <p className="text-[#FCEBD7] font-bold">{studioFacts.legalName}</p>
                                        <p className="text-sm text-[#FCEBD7]/70">Registered {studioFacts.legalRegistration}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-black text-[#E2494B] tracking-[0.2em] uppercase">Recognition</p>
                                        <p className="text-[#FCEBD7] font-bold">{studioFacts.recognition}</p>
                                    </div>

                                    <div className="pt-8 border-t border-[#61422D]/20 space-y-4">
                                        <p className="text-[10px] font-black text-[#E2494B] tracking-[0.2em] uppercase">Active Projects</p>
                                        <div className="flex flex-wrap gap-2">
                                            {studioInfo.activeProjects.map((project, i) => (
                                                <span key={i} className="px-3 py-1 rounded-md bg-[#61422D]/10 border border-[#61422D]/20 text-[#FCEBD7]/70 text-[10px] font-bold uppercase tracking-widest">
                                                    {project}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <p className="text-[10px] font-black text-[#E2494B] tracking-[0.2em] uppercase">Tech Stack</p>
                                        <div className="flex flex-wrap gap-2">
                                            {studioInfo.techStack.map((tech, i) => (
                                                <span key={i} className="px-3 py-1 rounded-md bg-[#61422D]/10 border border-[#61422D]/20 text-[#FCEBD7]/70 text-[10px] font-bold uppercase tracking-widest">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-12 p-6 rounded-2xl bg-[#E2494B]/5 border border-[#E2494B]/10">
                                    <p className="text-[#FCEBD7]/40 text-[10px] font-bold uppercase tracking-widest mb-3">Press Contact</p>
                                    <a href="mailto:contact@ariversestudio.com" className="text-[#FCEBD7] font-bold text-sm hover:text-[#E2494B] transition-colors">
                                        contact@ariversestudio.com
                                    </a>
                                </div>
                            </div>
                        </FadeIn>
                    </aside>

                </div>
            </div>
        </div>
    );
}
