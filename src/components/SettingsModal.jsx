import React from 'react'
import { X, Moon, Sun, Monitor, Move, LogIn, LogOut, User } from 'lucide-react'
import { Button } from './ui/button'
import { useTheme } from './theme-provider'
import { useAuth } from '../contexts/AuthContext'

export function SettingsModal({ isOpen, onClose, isEditMode, setIsEditMode }) {
    const { theme, setTheme } = useTheme()
    const { currentUser, loginWithGoogle, logout } = useAuth()

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="w-full max-w-md rounded-xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-6 border-b border-border/40">
                    <h3 className="text-xl font-semibold">設定</h3>
                    <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
                        <X className="h-5 w-5" />
                    </Button>
                </div>
                <div className="p-6 space-y-6">
                    {/* Theme Settings */}
                    <div className="space-y-3">
                        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">テーマ</h4>
                        <div className="grid grid-cols-3 gap-2">
                            <Button
                                variant={theme === 'light' ? 'default' : 'outline'}
                                className="w-full flex flex-col justify-center items-center gap-1 h-16"
                                onClick={() => setTheme('light')}
                            >
                                <Sun className="h-5 w-5" />
                                <span className="text-xs">ライト</span>
                            </Button>
                            <Button
                                variant={theme === 'dark' ? 'default' : 'outline'}
                                className="w-full flex flex-col justify-center items-center gap-1 h-16"
                                onClick={() => setTheme('dark')}
                            >
                                <Moon className="h-5 w-5" />
                                <span className="text-xs">ダーク</span>
                            </Button>
                            <Button
                                variant={theme === 'system' ? 'default' : 'outline'}
                                className="w-full flex flex-col justify-center items-center gap-1 h-16"
                                onClick={() => setTheme('system')}
                            >
                                <Monitor className="h-5 w-5" />
                                <span className="text-xs">システム</span>
                            </Button>
                        </div>
                    </div>

                    {/* Editor Settings */}
                    <div className="space-y-3">
                        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">カード管理</h4>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-secondary/20">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 text-primary rounded-md">
                                    <Move className="h-5 w-5" />
                                </div>
                                <div>
                                    <div className="font-medium">配置変更モード</div>
                                    <div className="text-xs text-muted-foreground">ドラッグ＆ドロップで並び替える</div>
                                </div>
                            </div>
                            <Button
                                variant={isEditMode ? "default" : "secondary"}
                                onClick={() => setIsEditMode(!isEditMode)}
                                disabled={!currentUser}
                            >
                                {isEditMode ? "オン" : "オフ"}
                            </Button>
                        </div>
                    </div>

                    {/* Account Settings */}
                    <div className="space-y-3">
                        <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">アカウント</h4>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-secondary/20">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 text-primary rounded-md">
                                    <User className="h-5 w-5" />
                                </div>
                                <div>
                                    <div className="font-medium">
                                        {currentUser ? currentUser.displayName || 'ログイン済み' : '未ログイン'}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {currentUser ? currentUser.email : '編集権限を持つにはログイン'}
                                    </div>
                                </div>
                            </div>
                            {currentUser ? (
                                <Button variant="secondary" onClick={logout}>
                                    <LogOut className="h-4 w-4 mr-2" />
                                    ログアウト
                                </Button>
                            ) : (
                                <Button onClick={loginWithGoogle}>
                                    <LogIn className="h-4 w-4 mr-2" />
                                    ログイン
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex justify-end p-6 border-t border-border/40 bg-secondary/20 rounded-b-xl">
                    <Button onClick={onClose}>閉じる</Button>
                </div>
            </div>
        </div>
    )
}
