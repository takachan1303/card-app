import React from 'react'
import { HelpCircle } from 'lucide-react'
import { Button } from '../ui/button'

export function Layout({ children, onHelpClick }) {
    return (
        <div className="min-h-screen bg-background font-sans antialiased">
            <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 max-w-screen-2xl items-center justify-between p-4 mx-auto">
                    <div className="mr-4 flex">
                        <a className="mr-6 flex items-center space-x-2" href="/">
                            <span className="hidden font-bold sm:inline-block">キーパーソン紹介</span>
                        </a>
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
