import { ChipData } from '../schemas/types'

class ChipStore {
    private store = new Map<string, ChipData>()

    register(data: ChipData): string {
        const id = `chip-${Math.random().toString(36).substring(2, 9)}`
        this.store.set(id, data)
        return id
    }

    get(id: string): ChipData | undefined {
        return this.store.get(id)
    }

    update(id: string, data: Partial<ChipData>) {
        const existing = this.store.get(id)
        if (existing) {
            this.store.set(id, { ...existing, ...data })
        }
    }

    delete(id: string) {
        this.store.delete(id)
    }

    clear() {
        this.store.clear()
    }
}

export const chipStore = new ChipStore()
