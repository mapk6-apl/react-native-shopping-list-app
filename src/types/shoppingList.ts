 //Structure of an individual item in our shopping list 
 export interface ShoppingItem { 
    id: string; 
    name: string; 
    quantity: number; 
    isPurchased: boolean; 
}

//Structure of our global Redux state 
export interface ShoppingListState { 
    items: ShoppingItem[];
    error: string | null; 
    }