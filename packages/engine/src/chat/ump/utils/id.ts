import { nanoid } from 'nanoid'

export const generateId = (prefix?: string) => {
    const id = nanoid(10)
    return prefix ? `${prefix}_${id}` : id
}

export const generateMessageId = () => generateId('msg')
export const generateBlockId = () => generateId('blk')
export const generateSectionId = () => generateId('sec')
