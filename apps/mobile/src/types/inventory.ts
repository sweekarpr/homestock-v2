export type InventoryItem = {
    id: string;
    name: string;
    quantity: number;
    unit: string;
    location: string;
    createdAt: string;
    updatedAt: string;

};

export type CreateInventroyItem = Omit<
    InventoryItem,
    'id' | 'createdAt' | 'updatedAt'
>;