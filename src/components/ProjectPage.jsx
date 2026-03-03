import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePeople } from '../hooks/usePeople';
import { useProjects } from '../hooks/useProjects';
import { PersonCard } from './PersonCard';
import { ArrowLeft, Edit2, Save, X, ImagePlus, Trash2, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';

export function ProjectPage() {
    const { projectName } = useParams();
    const { currentUser } = useAuth();
    const { people, loading: peopleLoading, removePerson } = usePeople();
    const { projects, loading: projectsLoading, saveProject } = useProjects();
    const [isEditing, setIsEditing] = useState(false);

    // 当該プロジェクトのFirestore情報を取得（無ければ空オブジェクト）
    const projectData = projects.find(p => p.id === projectName) || {};

    // 編集用の一時ステート（初期値はFirestoreのデータ、なければ空文字）
    const [editData, setEditData] = useState({
        description: projectData.description || '',
        phase: projectData.phase || '',
        links: projectData.links || '',
        coverImage: projectData.coverImage || null,
        subImages: projectData.subImages || []
    });

    // projectDataが変わった（初回読み込み時など）にeditDataも更新する
    React.useEffect(() => {
        setEditData({
            description: projectData.description || '',
            phase: projectData.phase || '',
            links: projectData.links || '',
            coverImage: projectData.coverImage || null,
            subImages: projectData.subImages || []
        });
    }, [projectData.description, projectData.phase, projectData.links, projectData.coverImage, projectData.subImages]);

    const handleCoverImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setEditData(prev => ({ ...prev, coverImage: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubImagesChange = (e) => {
        const files = Array.from(e.target.files);
        const remainingSlots = 3 - editData.subImages.length;
        const filesToAdd = files.slice(0, remainingSlots);

        if (filesToAdd.length > 0) {
            let loadedCount = 0;
            const newImages = [];

            filesToAdd.forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    newImages.push(reader.result);
                    loadedCount++;
                    if (loadedCount === filesToAdd.length) {
                        setEditData(prev => ({ ...prev, subImages: [...prev.subImages, ...newImages] }));
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeSubImage = (indexToRemove) => {
        setEditData(prev => ({
            ...prev,
            subImages: prev.subImages.filter((_, idx) => idx !== indexToRemove)
        }));
    };

    const removeCoverImage = () => {
        setEditData(prev => ({ ...prev, coverImage: null }));
    };

    const handleSave = async () => {
        await saveProject(projectName, editData);
        setIsEditing(false);
    };

    if (peopleLoading || projectsLoading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    // URLから取得したプロジェクト名を持つ人を抽出
    const projectMembers = people.filter(person =>
        person.participatingProjects && person.participatingProjects.includes(projectName)
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <Button variant="ghost" asChild className="mb-4 -ml-4 text-muted-foreground hover:text-foreground">
                    <Link to="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        ホームに戻る
                    </Link>
                </Button>
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                        {projectName}
                    </h1>
                    {currentUser && !isEditing && (
                        <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                            <Edit2 className="w-4 h-4 mr-2" />
                            プロジェクト情報を編集
                        </Button>
                    )}
                </div>

                <div className="bg-card border border-border rounded-xl p-6 shadow-sm mb-8 transition-all">
                    {isEditing ? (
                        <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
                            <div>
                                <label className="block text-sm font-medium mb-1">現在のフェーズ / ステータス</label>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    placeholder="例: フェーズ1：要件定義・リサーチ中"
                                    value={editData.phase}
                                    onChange={(e) => setEditData({ ...editData, phase: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">プロジェクトの目的・概要</label>
                                <textarea
                                    rows={4}
                                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                                    placeholder="このプロジェクトの目指すビジョンや活動内容を記述してください"
                                    value={editData.description}
                                    onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">関連リンク（URL）</label>
                                <input
                                    type="url"
                                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    placeholder="https://..."
                                    value={editData.links}
                                    onChange={(e) => setEditData({ ...editData, links: e.target.value })}
                                />
                            </div>
                            <div className="pt-4 border-t border-border/40">
                                <label className="block text-sm font-medium mb-2">カバー画像（メインビジュアル）</label>
                                {editData.coverImage ? (
                                    <div className="relative aspect-video w-full rounded-md overflow-hidden bg-muted group border border-border mb-6">
                                        <img src={editData.coverImage} alt="Cover" className="object-cover w-full h-full" />
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <Button type="button" variant="destructive" onClick={removeCoverImage}>
                                                <Trash2 className="w-4 h-4 mr-2" />
                                                削除
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <label className="flex flex-col items-center justify-center w-full aspect-[21/9] rounded-xl border-2 border-dashed border-border bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer text-muted-foreground mb-6">
                                        <ImagePlus className="w-8 h-8 mb-2" />
                                        <span className="text-sm font-medium">メイン画像を選択</span>
                                        <input type="file" className="hidden" accept="image/*" onChange={handleCoverImageChange} />
                                    </label>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">補足画像（最大3枚 / 現在 {editData.subImages.length}枚）</label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {editData.subImages.map((img, idx) => (
                                        <div key={idx} className="relative aspect-[4/3] rounded-md overflow-hidden bg-muted group border border-border">
                                            <img src={img} alt={`Sub image ${idx + 1}`} className="object-cover w-full h-full" />
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <Button type="button" variant="destructive" size="icon" onClick={() => removeSubImage(idx)}>
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                    {editData.subImages.length < 3 && (
                                        <label className="flex flex-col items-center justify-center aspect-[4/3] rounded-md border-2 border-dashed border-border bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer text-muted-foreground">
                                            <ImagePlus className="w-6 h-6 mb-2" />
                                            <span className="text-xs font-medium text-center">画像を追加<br />（残り{3 - editData.subImages.length}枚）</span>
                                            <input type="file" className="hidden" accept="image/*" multiple onChange={handleSubImagesChange} />
                                        </label>
                                    )}
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 pt-6 mt-4 border-t border-border/40">
                                <Button variant="ghost" onClick={() => setIsEditing(false)}>
                                    <X className="w-4 h-4 mr-2" />
                                    キャンセル
                                </Button>
                                <Button onClick={handleSave}>
                                    <Save className="w-4 h-4 mr-2" />
                                    保存して同期
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {/* Cover Image */}
                            {projectData.coverImage && (
                                <div className="w-full aspect-[21/9] md:aspect-[3/1] rounded-2xl overflow-hidden border border-border shadow-sm mb-6">
                                    <img src={projectData.coverImage} alt={projectName} className="w-full h-full object-cover" />
                                </div>
                            )}

                            {projectData.phase && (
                                <div>
                                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Phase</h3>
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-secondary text-secondary-foreground border border-border">
                                        {projectData.phase}
                                    </span>
                                </div>
                            )}

                            <div>
                                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">About Project</h3>
                                {projectData.description ? (
                                    <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                                        {projectData.description}
                                    </p>
                                ) : (
                                    <p className="text-muted-foreground/60 italic">
                                        （プロジェクトの目的や概要はまだ設定されていません）
                                    </p>
                                )}
                            </div>

                            {/* Sub Images Gallery */}
                            {projectData.subImages && projectData.subImages.length > 0 && (
                                <div>
                                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Gallery</h3>
                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                        {projectData.subImages.map((img, idx) => (
                                            <div key={idx} className="aspect-[4/3] rounded-xl overflow-hidden border border-border shadow-sm group">
                                                <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {projectData.links && (
                                <div>
                                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Links</h3>
                                    <a
                                        href={projectData.links}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary hover:underline flex items-center gap-1 text-sm font-medium"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        関連サイトを開く
                                    </a>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">参加メンバー ({projectMembers.length}名)</h2>
            </div>

            {projectMembers.length === 0 ? (
                <div className="text-center py-12 bg-muted/30 rounded-lg border border-dashed border-border">
                    <p className="text-muted-foreground">
                        このプロジェクトに参加しているメンバーはまだ登録されていません。
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {projectMembers.map(person => (
                        <PersonCard
                            key={person.id}
                            person={person}
                            variant="project"
                            onDelete={() => removePerson(person.id)}
                            onEdit={() => { }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
