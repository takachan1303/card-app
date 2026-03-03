import React from 'react'
import { Button } from './ui/button'
import { X, MousePointerClick, Plus, RotateCw } from 'lucide-react'

export function UsageGuide({ onClose }) {
    const steps = [
        {
            title: "カードを見る",
            icon: <MousePointerClick className="h-6 w-6 text-primary" />,
            description: "各カードをクリックすると、フリップ（回転）して裏面の詳細情報が表示されます。もう一度クリックすると元に戻ります。"
        },
        {
            title: "メンバーを追加",
            icon: <Plus className="h-6 w-6 text-primary" />,
            description: "右上の「メンバーを追加」ボタンから、新しいキーパーソンを登録できます。写真は自動的に最適化されます。"
        },
        {
            title: "データの保存",
            icon: <RotateCw className="h-6 w-6 text-primary" />,
            description: "追加したデータはブラウザに自動保存されます。ページを閉じてもデータは保持されます。"
        }
    ]

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200 relative">
                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-4 top-4"
                    onClick={onClose}
                >
                    <X className="h-4 w-4" />
                </Button>

                <div className="mb-6">
                    <h3 className="text-2xl font-bold">使い方ガイド</h3>
                    <p className="text-sm text-muted-foreground">このアプリの便利な使い方を紹介します。</p>
                </div>

                <div className="space-y-6">
                    {steps.map((step, index) => (
                        <div key={index} className="flex gap-4">
                            <div className="flex-none flex items-center justify-center w-12 h-12 rounded-full bg-secondary">
                                {step.icon}
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-semibold leading-none text-base">{step.title}</h4>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 pt-4 border-t border-border flex justify-end">
                    <Button onClick={onClose} className="w-full sm:w-auto">
                        理解しました
                    </Button>
                </div>
            </div>
        </div>
    )
}
