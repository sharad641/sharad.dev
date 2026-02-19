import React, { useEffect, useState } from "react";
import { Command } from "cmdk";
import { Search, Github, Mail, FileText, Smartphone, LayoutGrid, Code, Link as LinkIcon, X, Zap, Rocket, Globe } from "lucide-react";
import { SOCIAL_LINKS, PROJECTS, SERVICES } from "../constants";

const CommandPalette: React.FC = () => {
    const [open, setOpen] = useState(false);

    // Toggle with Ctrl+K or Cmd+K
    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    const handleSelect = (action: () => void) => {
        action();
        setOpen(false);
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 backdrop-blur-sm bg-black/80 animation-fade-in transition-all duration-200">
            {/* Backdrop click to close */}
            <div
                className="absolute inset-0"
                onClick={() => setOpen(false)}
            />

            <div className="relative w-full max-w-2xl bg-zinc-900 border border-white/10 rounded-xl shadow-2xl shadow-indigo-500/10 overflow-hidden animate-scale-in ring-1 ring-white/10">
                <Command label="Command Menu" className="w-full">

                    <div className="flex items-center border-b border-white/5 px-4 py-4">
                        <Search className="w-5 h-5 text-slate-400 mr-3" />
                        <Command.Input
                            autoFocus
                            placeholder="Search projects, services, or commands..."
                            className="w-full bg-transparent text-lg text-white placeholder:text-slate-500 outline-none border-none"
                        />
                        <button onClick={() => setOpen(false)} className="p-1 hover:bg-white/10 rounded-md transition-colors">
                            <X className="w-4 h-4 text-slate-400" />
                        </button>
                    </div>

                    <Command.List className="max-h-[60vh] overflow-y-auto p-2 scrollbar-hide">
                        <Command.Empty className="py-12 text-center text-slate-500">
                            <p>No results found.</p>
                            <p className="text-xs mt-2">Try searching for "React", "MVP", or "Contact"</p>
                        </Command.Empty>

                        <Command.Group heading="Navigation" className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2 mt-2">
                            <div className="space-y-1">
                                <CommandItem icon={LayoutGrid} name="Home" shortcut="H" onSelect={() => handleSelect(() => window.location.href = '#hero')} />
                                <CommandItem icon={Code} name="Portfolio" shortcut="P" onSelect={() => handleSelect(() => window.location.href = '#portfolio')} />
                                <CommandItem icon={FileText} name="Services" shortcut="S" onSelect={() => handleSelect(() => window.location.href = '#services')} />
                                <CommandItem icon={Mail} name="Contact" shortcut="C" onSelect={() => handleSelect(() => window.location.href = '#contact')} />
                            </div>
                        </Command.Group>

                        <Command.Group heading="Projects" className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2 mt-4">
                            <div className="space-y-1">
                                {PROJECTS.map((project) => (
                                    <CommandItem
                                        key={project.id}
                                        icon={Globe}
                                        name={project.title}
                                        shortcut="↵"
                                        onSelect={() => handleSelect(() => {
                                            window.location.href = '#portfolio';
                                            // Optional: Add logic to scroll to specific project
                                        })}
                                    />
                                ))}
                            </div>
                        </Command.Group>

                        <Command.Group heading="Services" className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2 mt-4">
                            <div className="space-y-1">
                                {SERVICES.map((service) => (
                                    <CommandItem
                                        key={service.id}
                                        icon={Rocket}
                                        name={service.title}
                                        onSelect={() => handleSelect(() => window.location.href = '#services')}
                                    />
                                ))}
                            </div>
                        </Command.Group>

                        <Command.Group heading="Socials & Links" className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2 mt-4">
                            <div className="space-y-1">
                                <CommandItem icon={Github} name="GitHub" onSelect={() => handleSelect(() => window.open(SOCIAL_LINKS.github.url, '_blank'))} />
                                <CommandItem icon={LinkIcon} name="LinkedIn" onSelect={() => handleSelect(() => window.open(SOCIAL_LINKS.linkedin.url, '_blank'))} />
                            </div>
                        </Command.Group>

                        <Command.Group heading="Actions" className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2 mt-4">
                            <div className="space-y-1">
                                <CommandItem icon={Smartphone} name="Tap to Call" onSelect={() => handleSelect(() => window.location.href = SOCIAL_LINKS.phone.url)} />
                                <CommandItem icon={Mail} name="Copy Email" shortcut="⌘C" onSelect={() => handleSelect(() => {
                                    navigator.clipboard.writeText(SOCIAL_LINKS.email.url.replace('mailto:', ''));
                                    alert("Email copied to clipboard!");
                                })} />
                            </div>
                        </Command.Group>
                    </Command.List>

                    <div className="border-t border-white/5 bg-white/[0.02] px-4 py-3 flex items-center justify-between">
                        <div className="flex gap-4 text-xs text-slate-500">
                            <span><strong>↑↓</strong> to navigate</span>
                            <span><strong>↵</strong> to select</span>
                        </div>
                        <div className="flex gap-2">
                            <span className="text-xs bg-white/10 px-1.5 py-0.5 rounded text-slate-400">Esc</span>
                            <span className="text-xs text-slate-500">to close</span>
                        </div>
                    </div>

                </Command>
            </div>
        </div>
    );
};

const CommandItem = ({ icon: Icon, name, shortcut, onSelect }: { icon: any, name: string, shortcut?: string, onSelect: () => void }) => {
    return (
        <Command.Item
            onSelect={onSelect}
            className="flex items-center px-3 py-3 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white aria-selected:bg-white/10 aria-selected:text-white cursor-pointer transition-all group"
        >
            <div className="p-2 bg-white/5 rounded-md mr-3 group-hover:bg-white/10 group-aria-selected:bg-white/20 transition-colors">
                <Icon className="w-4 h-4" />
            </div>
            <span className="flex-1 font-medium">{name}</span>
            {shortcut && (
                <span className="text-[10px] text-slate-500 bg-white/5 px-2 py-1 rounded group-hover:bg-white/10 group-aria-selected:text-slate-300 transition-colors font-mono">
                    {shortcut}
                </span>
            )}
        </Command.Item>
    )
}

export default CommandPalette;
