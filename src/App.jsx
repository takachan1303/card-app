import { useState } from 'react'
import { Plus, Search, Settings } from 'lucide-react'
import { Layout } from './components/Layout/Layout'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'
import { PersonCard } from './components/PersonCard'
import { AddPersonForm } from './components/AddPersonForm'
import { UsageGuide } from './components/UsageGuide'
import { SettingsModal } from './components/SettingsModal'
import { usePeople } from './hooks/usePeople'
import { ThemeProvider } from './components/theme-provider'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { SortableItem } from './components/SortableItem';

function App() {
  const { people, addPerson, removePerson, reorderPeople, loading } = usePeople()
  const [isAdding, setIsAdding] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isEditMode, setIsEditMode] = useState(false)
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = people.findIndex((p) => p.id === active.id);
      const newIndex = people.findIndex((p) => p.id === over.id);

      reorderPeople(arrayMove(people, oldIndex, newIndex));
    }
  };

  const handleAdd = (personData) => {
    addPerson(personData)
    setIsAdding(false)
  }

  const filteredPeople = people.filter(person => {
    const query = searchQuery.toLowerCase()
    const nameMatch = person.name?.toLowerCase().includes(query)
    const roleMatch = person.role?.toLowerCase().includes(query)
    const skillMatch = person.skills?.some(skill => skill.toLowerCase().includes(query))
    return nameMatch || roleMatch || skillMatch
  })

  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <Layout onHelpClick={() => setShowGuide(true)}>
        {showGuide && <UsageGuide onClose={() => setShowGuide(false)} />}
        <div className="space-y-8">
          <div className="flex flex-col gap-6 border-b border-border/40 pb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-3xl font-bold tracking-tight">Key People</h2>
                <p className="text-muted-foreground text-lg">
                  プロジェクトの主要メンバーとその役割を紹介します。
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowSettings(true)}
                  className="shadow-sm transition-all whitespace-nowrap"
                  size="lg"
                  title="設定"
                >
                  <Settings className="mr-2 h-5 w-5" />
                  設定
                </Button>
                <Button
                  onClick={() => setIsAdding(true)}
                  className="shadow-lg hover:shadow-xl transition-all whitespace-nowrap"
                  size="lg"
                >
                  <Plus className="mr-2 h-5 w-5" />
                  追加
                </Button>
              </div>
            </div>

            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="名前、役職、スキルで検索..."
                className="pl-10 bg-secondary/50 border-secondary-foreground/10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {isAdding && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
              <div className="w-full max-w-2xl rounded-xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[85vh] overflow-y-auto">
                <div className="mb-6">
                  <h3 className="text-2xl font-semibold">新しいメンバーを追加</h3>
                  <p className="text-sm text-muted-foreground">
                    必要な情報を入力し、リストに追加してください。
                  </p>
                </div>
                <AddPersonForm
                  onAdd={handleAdd}
                  onCancel={() => setIsAdding(false)}
                />
              </div>
            </div>
          )}

          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : filteredPeople.length > 0 ? (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={filteredPeople}
                strategy={rectSortingStrategy}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {filteredPeople.map((person) => (
                    <SortableItem key={person.id} id={person.id} disabled={!isEditMode || searchQuery !== ''}>
                      <PersonCard
                        person={person}
                        onDelete={() => removePerson(person.id)}
                      />
                    </SortableItem>
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          ) : (
            <div className="flex flex-col items-center justify-center h-96 rounded-xl border border-dashed border-border p-8 text-center animate-in fade-in duration-500">
              <div className="rounded-full bg-muted p-4 mb-4">
                <Plus className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">まだメンバーがいません</h3>
              <p className="text-muted-foreground max-w-sm mb-6">
                右上の「メンバーを追加」ボタンから最初のキーパーソンを追加してください。
              </p>
              <Button onClick={() => setIsAdding(true)}>
                メンバーを追加
              </Button>
            </div>
          )}
          <SettingsModal
            isOpen={showSettings}
            onClose={() => setShowSettings(false)}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
          />
        </div>
      </Layout>
    </ThemeProvider>
  )
}

export default App
