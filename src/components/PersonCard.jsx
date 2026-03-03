import React, { useState } from 'react'
import { Github, Linkedin, Twitter, X, Instagram, Facebook, Globe, Link, Pencil } from 'lucide-react'
import { cn } from '../lib/utils'
import { Button } from './ui/button'
import { useAuth } from '../contexts/AuthContext'
import { Link as RouterLink } from 'react-router-dom'

const XIcon = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
)

const TikTokIcon = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91.04c.08 1.53.63 3.09 1.75 4.17c1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97c-.57-.26-1.1-.59-1.62-.93v8.12c0 4.48-3.58 8.16-8.06 8.16c-4.48 0-8.16-3.68-8.16-8.16c0-4.48 3.58-8.16 8.16-8.16c.16 0 .32.01.48.02v4.05c-.16-.02-.32-.02-.48-.02c-2.26 0-4.13 1.87-4.13 4.13c0 2.26 1.87 4.13 4.13 4.13c2.26 0 4.13-1.87 4.13-4.13V.02Z" />
    </svg>
)

export function PersonCard({ person, onDelete, onEdit, variant = "default" }) {
    const [isFlipped, setIsFlipped] = useState(false)
    const { currentUser } = useAuth()

    const handleDelete = (e) => {
        e.stopPropagation()
        if (window.confirm(`${person.name}さんを削除してもよろしいですか？`)) {
            onDelete()
        }
    }

    const getSocialIcon = (url) => {
        if (url.includes('twitter.com') || url.includes('x.com')) return <XIcon size={20} />
        if (url.includes('tiktok.com')) return <TikTokIcon size={20} />
        if (url.includes('linkedin.com')) return <Linkedin size={20} />
        if (url.includes('github.com')) return <Github size={20} />
        if (url.includes('instagram.com')) return <Instagram size={20} />
        if (url.includes('facebook.com')) return <Facebook size={20} />
        return <Link size={20} />
    }

    const getSocialColor = (url) => {
        if (url.includes('twitter.com') || url.includes('x.com')) return 'hover:bg-foreground hover:text-background'
        if (url.includes('tiktok.com')) return 'hover:bg-foreground hover:text-background'
        if (url.includes('linkedin.com')) return 'hover:bg-[#0077b5]'
        if (url.includes('github.com')) return 'hover:bg-[#333]'
        if (url.includes('instagram.com')) return 'hover:bg-[#E1306C]'
        if (url.includes('facebook.com')) return 'hover:bg-[#1877F2]'
        return 'hover:bg-primary'
    }

    return (
        <div
            className={`group w-full aspect-[3/5] perspective-1000 ${variant === "default" ? "cursor-pointer" : ""}`}
            onClick={() => variant === "default" && setIsFlipped(!isFlipped)}
        >
            <div className={cn(
                "relative h-full w-full transition-transform duration-500 transform-style-3d shadow-xl rounded-xl",
                isFlipped ? "rotate-y-180" : "rotate-y-0"
            )}>
                {/* Front */}
                <div className="absolute h-full w-full backface-hidden">
                    <div className="flex flex-col h-full rounded-xl bg-card border border-border overflow-hidden relative">
                        {/* 編集・削除ボタン (デフォルト時のみ) */}
                        {currentUser && variant === "default" && (
                            <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                                <Button
                                    variant="secondary"
                                    size="icon"
                                    className="h-8 w-8 rounded-full shadow-md bg-white/80 hover:bg-white text-secondary-foreground"
                                    onClick={(e) => { e.stopPropagation(); onEdit(); }}
                                    onPointerDown={(e) => e.stopPropagation()}
                                    title="編集"
                                >
                                    <Pencil className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="destructive"
                                    size="icon"
                                    className="h-8 w-8 rounded-full shadow-md"
                                    onClick={handleDelete}
                                    onPointerDown={(e) => e.stopPropagation()}
                                    title="削除"
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        )}

                        <div className={`w-full overflow-hidden bg-muted relative ${variant === "project" ? "h-4/5" : "h-3/4"}`}>
                            {person.image ? (
                                <img
                                    src={person.image}
                                    alt={person.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-secondary text-secondary-foreground text-5xl font-bold">
                                    {person.name?.[0]}
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90" />
                            {variant === "default" && (
                                <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                                    {person.position && (
                                        <p className="text-sm font-medium opacity-90 mb-1.5 tracking-wide inline-block px-2.5 py-1 rounded-full bg-primary/90 backdrop-blur-sm border border-white/20 w-fit line-clamp-2 leading-tight">
                                            {person.position}
                                        </p>
                                    )}
                                    <h3 className="text-3xl font-bold tracking-tight shadow-black drop-shadow-md leading-tight mb-1">
                                        {person.name}
                                    </h3>
                                    {person.organization && (
                                        <p className="text-sm font-medium opacity-90 shadow-black drop-shadow-md line-clamp-2 leading-tight">
                                            {person.organization}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                        {variant === "default" && (
                            <div className="flex-1 p-6 flex flex-col justify-between bg-card">
                                <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
                                    {person.background || "詳細情報なし"}
                                </p>
                                <div className="mt-4 flex items-center justify-end text-sm text-primary font-medium group-hover:underline underline-offset-4">
                                    詳細を見る →
                                </div>
                            </div>
                        )}
                        {variant === "project" && (
                            <div className="flex-1 p-4 flex flex-col justify-center bg-card text-center relative z-10 -mt-2 rounded-t-xl">
                                <h3 className="text-xl font-bold tracking-tight mb-1">{person.name}</h3>
                                {person.organization && (
                                    <p className="text-sm text-muted-foreground line-clamp-1">{person.organization}</p>
                                )}
                                {person.position && (
                                    <p className="text-xs font-semibold text-primary mt-1 line-clamp-1">{person.position}</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Back (デフォルトモード時のみコンテンツを描画・または裏面自体をアクセス不能にする) */}
                {variant === "default" && (
                    <div className="absolute h-full w-full backface-hidden rotate-y-180 rounded-xl bg-card border border-border p-8 text-card-foreground overflow-y-auto scrollbar-thin scrollbar-thumb-muted-foreground/30 hover:scrollbar-thumb-muted-foreground/50 transition-colors">
                        <div className="flex flex-col min-h-full">
                            {/* 裏面にも編集・削除ボタン */}
                            {currentUser && (
                                <div className="absolute top-4 right-4 z-10 flex gap-2">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 rounded-full hover:bg-secondary/80"
                                        onClick={(e) => { e.stopPropagation(); onEdit(); }}
                                        onPointerDown={(e) => e.stopPropagation()}
                                        title="編集"
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 rounded-full hover:bg-destructive/10 hover:text-destructive"
                                        onClick={handleDelete}
                                        onPointerDown={(e) => e.stopPropagation()}
                                        title="削除"
                                    >
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-2xl font-bold mb-2">{person.name}</h3>
                                {person.organization && <p className="text-muted-foreground">{person.organization}</p>}
                                {person.position && <p className="text-primary font-semibold text-lg">{person.position}</p>}
                            </div>

                            <div className="flex-1 space-y-6">
                                <div>
                                    <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground border-b pb-2">経歴・背景</h4>
                                    <p className="text-sm leading-7 whitespace-pre-wrap text-foreground/90">
                                        {person.background || "情報がまだ追加されていません。"}
                                    </p>
                                </div>

                                {person.participatingProjects && person.participatingProjects.length > 0 && (
                                    <div>
                                        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground border-b pb-2">Projects</h4>
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {person.participatingProjects.map((project, index) => (
                                                <RouterLink
                                                    key={index}
                                                    to={`/project/${encodeURIComponent(project)}`}
                                                    onClick={(e) => e.stopPropagation()} // カード反転を防ぐ
                                                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
                                                >
                                                    {project}
                                                </RouterLink>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {person.skills && person.skills.length > 0 && (
                                    <div>
                                        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground border-b pb-2">Skills</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {person.skills.map((skill, index) => (
                                                <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {person.backImages && person.backImages.length > 0 && (
                                    <div>
                                        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground border-b pb-2">Gallery</h4>
                                        <div className="grid grid-cols-2 gap-2 mt-2">
                                            {person.backImages.map((img, idx) => (
                                                <div key={idx} className="aspect-square rounded-md overflow-hidden bg-muted border border-border shadow-sm">
                                                    <img src={img} alt="Gallery" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* SNS Display Logic Update */}
                                {person.socials && (Array.isArray(person.socials) ? person.socials.some(s => s) : Object.values(person.socials).some(s => s)) && (
                                    <div>
                                        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-muted-foreground border-b pb-2">Socials</h4>
                                        <div className="flex gap-4">
                                            {Array.isArray(person.socials) ? (
                                                person.socials.map((url, idx) => {
                                                    if (!url) return null;
                                                    return (
                                                        <a key={idx} href={url} target="_blank" rel="noopener noreferrer"
                                                            className={`p-3 rounded-full bg-secondary text-secondary-foreground hover:text-white transition-all transform hover:scale-110 shadow-sm ${getSocialColor(url)}`}>
                                                            {getSocialIcon(url)}
                                                        </a>
                                                    )
                                                })
                                            ) : (
                                                // Fallback for old data structure
                                                Object.entries(person.socials).map(([key, url]) => {
                                                    if (!url) return null;
                                                    return (
                                                        <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-white transition-all transform hover:scale-110 shadow-sm">
                                                            <Link size={20} />
                                                        </a>
                                                    )
                                                })
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="mt-8 pt-4 text-center">
                                <Button variant="outline" size="sm" className="w-full" onClick={(e) => {
                                    e.stopPropagation();
                                    setIsFlipped(false);
                                }} onPointerDown={(e) => e.stopPropagation()}>
                                    戻る
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
