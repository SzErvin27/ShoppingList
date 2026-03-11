import { useEffect, useState } from "preact/hooks";
import type { ShoppingItem, ShoppingList, SortMode } from "./types";
import { loadShoppingLists, saveShoppingLists } from "./storage";
import { AppHeader } from "./components/layout/AppHeader";
import { AppFooter } from "./components/layout/AppFooter";
import { ListSelector } from "./components/lists/ListSelector";
import { MainArea } from "./components/layout/MainArea";

/**
 * A fő alkalmazás komponens, amely kezeli a listák állapotát és a fő elrendezést.
 */
export function App() {
  const [lists, setLists] = useState<ShoppingList[]>([]); // Az összes bevásárlólista
  const [selectedListId, setSelectedListId] = useState<number | null>(null); // A kiválasztott lista
  const [sortMode, setSortMode] = useState<SortMode>("name"); // Rendezési mód

  // Betöltés induláskor
  useEffect(() => {
    const saved = loadShoppingLists();
    setLists(saved);
    if (saved.length > 0) {
      setSelectedListId(saved[0].id);
    }
  }, []);

  // Mentés minden módosítás után
  useEffect(() => {
    saveShoppingLists(lists);
  }, [lists]);

  // Kiválasztott lista lekérése
  const selectedList =
    lists.find((l: ShoppingList) => l.id === selectedListId) ?? null;

  // Lista létrehozása
  function handleCreateList(name: string) {
    const id = Date.now();
    const newList: ShoppingList = { id, name, items: [] };
    setLists((prev: ShoppingList[]) => [...prev, newList]);
    setSelectedListId(id);
  }

  /** A kiválasztott lista törlése */
  function handleDeleteList() {
    if (selectedListId === null) {
      return;
    }
    
    setLists((prev) => {
      const filtered = prev.filter((l) => l.id !== selectedListId);

      // Új kijelölés beállítása
      if (filtered.length === 0) {
        setSelectedListId(null);
      } else {
        setSelectedListId(filtered[0].id);
      }

      return filtered;
    });
  }

  // Tétel hozzáadása a kiválasztott listához
  function handleAddItem(
    name: string,
    quantity: number,
    unit: string,
    category: string
  ) {
    if (!selectedList) {
      return;
    }
    const newItem: ShoppingItem = {
      id: Date.now(),
      name,
      quantity,
      unit,
      category,
      purchased: false,
    };
    setLists((prev: ShoppingList[]) =>
      prev.map((l: ShoppingList) =>
        l.id === selectedList.id ? { ...l, items: [...l.items, newItem] } : l
      )
    );
  }

  // Tétel frissítése a kiválasztott listában
  function handleUpdateItem(id: number, patch: Partial<ShoppingItem>) {
    if (!selectedList) {
      return;
    }
    setLists((prev: ShoppingList[]) =>
      prev.map((l: ShoppingList) =>
        l.id === selectedList.id
          ? {
              ...l,
              items: l.items.map((item: ShoppingItem) =>
                item.id === id ? { ...item, ...patch } : item
              ),
            }
          : l
      )
    );
  }

  // Tétel törlése a kiválasztott listából
  function handleDeleteItem(id: number) {
    if (!selectedList) {
      return;
    }
    setLists((prev: ShoppingList[]) =>
      prev.map((l: ShoppingList) =>
        l.id === selectedList.id
          ? {
              ...l,
              items: l.items.filter((item: ShoppingItem) => item.id !== id),
            }
          : l
      )
    );
  }

  // Rendezési mód változtatása
  function handleChangeSort(mode: SortMode) {
    setSortMode(mode);
  }

  // Fő renderelés
  return (
    <div class="App">
      <AppHeader />
      <div class="App-layout">
        <ListSelector
          lists={lists}
          selectedId={selectedListId}
          onSelect={setSelectedListId}
          onCreate={handleCreateList}
        />
        <MainArea
          selectedList={selectedList}
          sortMode={sortMode}
          onChangeSort={handleChangeSort}
          onAddItem={handleAddItem}
          onUpdateItem={handleUpdateItem}
          onDeleteItem={handleDeleteItem}
          onDeleteList={handleDeleteList}
        />
      </div>
      <AppFooter />
    </div>
  );
}
