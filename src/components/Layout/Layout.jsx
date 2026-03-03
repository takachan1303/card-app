import React from 'react'
import { HelpCircle, Users, FolderGit2 } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '../ui/button'

export function Layout({ children, onHelpClick }) {
    const location = useLocation();

    return (
        <div className="min-h-screen bg-background font-sans antialiased">
            <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 max-w-screen-2xl items-center justify-between p-4 mx-auto">
                    <div className="mr-4 flex items-center gap-6">
                        <Link
                            to="/"
                            className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-foreground/80 ${location.pathname === '/' ? 'text-foreground' : 'text-foreground/60'}`}
                        >
                            <Users className="h-4 w-4" />
                            <span className="hidden sm:inline-block">キーパーソン紹介</span>
                        </Link>
                        <Link
                            to="/projects"
                            className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-foreground/80 ${location.pathname === '/projects' ? 'text-foreground' : 'text-foreground/60'}`}
                        >
                            <FolderGit2 className="h-4 w-4" />
                            <span className="hidden sm:inline-block">プロジェクト紹介</span>
                        </Link>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={onHelpClick} title="使い方を見る">
                            <HelpCircle className="h-5 w-5" />
                            <span className="sr-only">使い方</span>
                        </Button>
                    </div>
                </div>
            </header>
            <main className="flex-1">
                <div className="container relative max-w-screen-2xl mx-auto p-4 md:p-8">
                    {children}
                </div>
            </main>
            <footer className="py-6 md:px-8 md:py-0">
                <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row mx-auto">
                    <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
                        Built with React & Tailwind CSS.
                    </p>
                </div>
            </footer>
        </div>
    )
}
