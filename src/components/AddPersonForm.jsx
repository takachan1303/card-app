import React, { useState, useRef } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Upload, X, Twitter, Linkedin, Github } from 'lucide-react'

export function AddPersonForm({ onAdd, onCancel, initialData }) {
    const [formData, setFormData] = useState(() => {
        if (initialData) {
            return {
                ...initialData,
                participatingProjects: initialData.participatingProjects || [],
                socials: initialData.socials || ['', '', '']
            }
        }
        return {
            name: '',
            organization: '',
            position: '',
            participatingProjects: [],
            background: '',
            socials: ['', '', ''],
            skills: []
        }
    })
    const [imagePreview, setImagePreview] = useState(initialData?.image || null)
    const [backImages, setBackImages] = useState(initialData?.backImages || [])
    const [skillInput, setSkillInput] = useState('')
    const [projectInput, setProjectInput] = useState('')
    const fileInputRef = useRef(null)
    const backFileInputRef = useRef(null)

    const handleChange = (e) => {
        const { name, value } = e.target

        // SNSリンクの処理 (socials.0, socials.1, socials.2)
        if (name.startsWith('socials.')) {
            const index = parseInt(name.split('.')[1])
            setFormData(prev => {
                const newSocials = [...prev.socials]
                newSocials[index] = value
                return { ...prev, socials: newSocials }
            })
            return
        }

        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleAddSkill = (e) => {
        e.preventDefault()
        if (!skillInput.trim()) return

        // カンマ区切りの文字列を配列に変換し、空白を除去してフィルタリング
        const newSkills = skillInput.split(',')
            .map(s => s.trim())
            .filter(s => s && !formData.skills.includes(s));

        if (newSkills.length === 0) {
            setSkillInput('')
            return;
        }

        setFormData(prev => ({
            ...prev,
            skills: [...prev.skills, ...newSkills]
        }))
        setSkillInput('')
    }

    const handleRemoveSkill = (skillToRemove) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter(skill => skill !== skillToRemove)
        }))
    }

    const handleAddProject = (e) => {
        e.preventDefault()
        if (!projectInput.trim()) return

        // カンマ区切りの文字列を配列に変換し、空白を除去してフィルタリング
        const newProjects = projectInput.split(',')
            .map(p => p.trim())
            .filter(p => p && !formData.participatingProjects.includes(p));

        if (newProjects.length === 0) {
            setProjectInput('')
            return;
        }

        setFormData(prev => ({
            ...prev,
            participatingProjects: [...prev.participatingProjects, ...newProjects]
        }))
        setProjectInput('')
    }

    const handleRemoveProject = (projectToRemove) => {
        setFormData(prev => ({
            ...prev,
            participatingProjects: prev.participatingProjects.filter(p => p !== projectToRemove)
        }))
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert("画像サイズは5MB以下にしてください")
                return
            }

            const reader = new FileReader()
            reader.onloadend = () => {
                setImagePreview(reader.result)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleBackImagesChange = (e) => {
        const files = Array.from(e.target.files)
        if (!files.length) return

        let validFiles = files.filter(f => f.size <= 5 * 1024 * 1024)
        if (validFiles.length < files.length) {
            alert("5MB以下の画像のみ追加されました。")
        }

        validFiles.forEach(file => {
            const reader = new FileReader()
            reader.onloadend = () => {
                setBackImages(prev => [...prev, reader.result])
            }
            reader.readAsDataURL(file)
        })
    }

    const removeBackImage = (index) => {
        setBackImages(prev => prev.filter((_, i) => i !== index))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.name || (!formData.organization && !formData.position)) return

        const baseData = {
            ...formData,
            image: imagePreview,
            backImages: backImages,
        }

        if (initialData) {
            onAdd(baseData);
        } else {
            onAdd({
                ...baseData,
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString()
            })
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                {/* Image Upload */}
                <div className="flex flex-col items-center justify-center space-y-4">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        accept="image/*"
                        className="hidden"
                    />
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full max-w-[240px] aspect-[3/5] rounded-xl bg-muted flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors overflow-hidden border-2 border-dashed border-muted-foreground/50 relative group mx-auto shadow-sm"
                    >
                        {imagePreview ? (
                            <>
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Upload className="text-white h-6 w-6" />
                                </div>
                            </>
                        ) : (
                            <div className="text-center p-2">
                                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-1" />
                                <span className="text-xs text-muted-foreground">写真を追加</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">名前 *</label>
                        <Input
                            name="name"
                            placeholder="山田 太郎"
                            required
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">所属団体</label>
                        <Input
                            name="organization"
                            placeholder="株式会社○○ / ○○プロジェクト"
                            value={formData.organization}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">役職/肩書き *</label>
                        <Input
                            name="position"
                            placeholder="代表取締役 / マネージャー"
                            required
                            value={formData.position}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">参加プロジェクト (Enterで追加・カンマ区切り可)</label>
                    <div className="flex gap-2">
                        <Input
                            value={projectInput}
                            onChange={(e) => setProjectInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault()
                                    handleAddProject(e)
                                }
                            }}
                            placeholder="例: ヨリマチエール, 吉田家の四季"
                        />
                        <Button type="button" onClick={handleAddProject} variant="secondary">
                            追加
                        </Button>
                    </div>
                    {formData.participatingProjects.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                            {formData.participatingProjects.map((project, index) => (
                                <span key={index} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                    {project}
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveProject(project)}
                                        className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                                    >
                                        <X size={12} />
                                    </button>
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">経歴・詳細 (Markdown対応)</label>
                    <textarea
                        className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        name="background"
                        placeholder="これまでの経歴や専門スキルについて..."
                        value={formData.background}
                        onChange={handleChange}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">スキル (Enterで追加・カンマ区切り可)</label>
                    <div className="flex gap-2">
                        <Input
                            value={skillInput}
                            onChange={(e) => setSkillInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault()
                                    handleAddSkill(e)
                                }
                            }}
                            placeholder="例: React, デザイン, 営業"
                        />
                        <Button type="button" onClick={handleAddSkill} variant="secondary">
                            追加
                        </Button>
                    </div>
                    {formData.skills.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                            {formData.skills.map((skill, index) => (
                                <span key={index} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                    {skill}
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveSkill(skill)}
                                        className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                                    >
                                        <X size={12} />
                                    </button>
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* Back Images Upload */}
                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">象徴する画像 (裏面表示用・複数可)</label>
                    <input
                        type="file"
                        ref={backFileInputRef}
                        onChange={handleBackImagesChange}
                        accept="image/*"
                        multiple
                        className="hidden"
                    />
                    <div className="flex flex-wrap gap-3 mt-2">
                        {backImages.map((img, idx) => (
                            <div key={idx} className="relative w-20 h-20 rounded-md overflow-hidden bg-muted group shadow-sm">
                                <img src={img} alt="Gallery Preview" className="w-full h-full object-cover" />
                                <button
                                    type="button"
                                    onClick={() => removeBackImage(idx)}
                                    className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        ))}
                        <div
                            onClick={() => backFileInputRef.current?.click()}
                            className="w-20 h-20 rounded-md flex flex-col items-center justify-center cursor-pointer hover:bg-muted transition-colors border-2 border-dashed border-muted-foreground/40 text-muted-foreground"
                        >
                            <Upload className="h-5 w-5 mb-1" />
                            <span className="text-[10px]">追加</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-border">
                    <label className="text-sm font-semibold">SNSリンク (最大3つ)</label>
                    <div className="grid grid-cols-1 gap-3">
                        {formData.socials.map((url, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <Input
                                    name={`socials.${index}`}
                                    placeholder={`URLを入力 (例: https://twitter.com/...)`}
                                    className="h-9"
                                    value={url}
                                    onChange={handleChange}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={onCancel}>
                    キャンセル
                </Button>
                <Button type="submit">
                    {initialData ? "変更を保存" : "追加する"}
                </Button>
            </div>
        </form>
    )
}
