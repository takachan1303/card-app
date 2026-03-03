import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProjects } from '../hooks/useProjects';
import { usePeople } from '../hooks/usePeople';
import { Layout } from './Layout/Layout';
import { Search, FolderGit2 } from 'lucide-react';
import { Input } from './ui/input';

export function ProjectsList() {
    const { projects, loading: projectsLoading } = useProjects();
    const { people, loading: peopleLoading } = usePeople();
    const [searchQuery, setSearchQuery] = useState('');

    const loading = projectsLoading || peopleLoading;

    // "people" の中から、参加プロジェクト一覧を抽出し、Firestoreのprojectsデータとマージする
    // プロジェクト名がかぶらないようにSetを使う
    const allProjectNames = new Set([
        ...projects.map(p => p.id),
        ...people.flatMap(person => person.participatingProjects || [])
    ]);

    const projectDataList = Array.from(allProjectNames).map(projectName => {
        // DB上のデータがあれば取得
        const dbProject = projects.find(p => p.id === projectName) || {};
        // このプロジェクトに参加しているメンバー数
        const membersCount = people.filter(person =>
            person.participatingProjects && person.participatingProjects.includes(projectName)
        ).length;

        return {
            name: projectName,
            description: dbProject.description || "プロジェクトの概要は未設定です",
            phase: dbProject.phase,
            membersCount
        };
    });

    const filteredProjects = projectDataList.filter(project => {
        const query = searchQuery.toLowerCase();
        return (
            project.name.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query) ||
            (project.phase && project.phase.toLowerCase().includes(query))
        );
    });

    return (
        <Layout>
            <div className="space-y-8 animate-in fade-in duration-300">
                <div className="flex flex-col gap-6 border-b border-border/40 pb-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1">
                            <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
                            <p className="text-muted-foreground text-lg">
                                現在進行中のプロジェクトや活動の紹介です。
                            </p>
                        </div>
                    </div>

                    <div className="relative max-w-md w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="プロジェクト名、内容で検索..."
                            className="pl-10 bg-secondary/50 border-secondary-foreground/10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="flex h-64 items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                ) : filteredProjects.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredProjects.map((project) => (
                            <Link
                                key={project.name}
                                to={`/project/${encodeURIComponent(project.name)}`}
                                className="group block h-full"
                            >
                                <div className="h-full bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-all hover:border-primary/50 relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-2 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-secondary rounded-lg text-secondary-foreground">
                                                <FolderGit2 className="w-5 h-5" />
                                            </div>
                                            <h3 className="text-xl font-bold tracking-tight line-clamp-1">{project.name}</h3>
                                        </div>
                                    </div>

                                    {project.phase && (
                                        <div className="mb-3">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
                                                {project.phase}
                                            </span>
                                        </div>
                                    )}

                                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6">
                                        {project.description}
                                    </p>

                                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between pt-4 border-t border-border/50">
                                        <span className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                                            参加メンバー <span className="bg-secondary px-2 py-0.5 rounded-full text-foreground">{project.membersCount}</span>
                                        </span>
                                        <span className="text-sm text-primary font-medium group-hover:underline underline-offset-4">
                                            詳細を見る →
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-muted/20 border border-dashed border-border rounded-xl">
                        <FolderGit2 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                        <h3 className="text-lg font-semibold mb-2">まだプロジェクトがありません</h3>
                        <p className="text-muted-foreground">
                            メンバーに「参加プロジェクト」が登録されると、自動的にここに表示されます。
                        </p>
                    </div>
                )}
            </div>
        </Layout>
    );
}
