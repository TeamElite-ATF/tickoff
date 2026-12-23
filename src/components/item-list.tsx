// src/components/item-list.tsx
"use client";

import { useState, useTransition } from "react";

import { reorderItems } from "@/app/actions/items";
import { ItemRow } from "@/components/item-row";

type ListItem = {
  id: string;
  text: string;
  done: boolean;
  position: number;
};

export function ItemList({
  listId,
  items,
}: {
  listId: string;
  items: ListItem[];
}) {
  const [orderedItems, setOrderedItems] = useState(items);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function saveOrder(nextItems: ListItem[]) {
    const previousItems = orderedItems;
    setOrderedItems(nextItems);
    setError("");

    const formData = new FormData();
    formData.set("listId", listId);
    formData.set("itemIds", JSON.stringify(nextItems.map((item) => item.id)));

    startTransition(async () => {
      const result = await reorderItems(formData);
      if (result.error) {
        setOrderedItems(previousItems);
        setError(result.error);
      }
    });
  }

  function moveItem(sourceId: string, targetId: string) {
    if (sourceId === targetId || isPending) return;

    const nextItems = [...orderedItems];
    const sourceIndex = nextItems.findIndex((item) => item.id === sourceId);
    const targetIndex = nextItems.findIndex((item) => item.id === targetId);
    if (sourceIndex < 0 || targetIndex < 0) return;

    const [moved] = nextItems.splice(sourceIndex, 1);
    nextItems.splice(targetIndex, 0, moved);
    saveOrder(nextItems);
  }

  function moveBy(index: number, offset: number) {
    const targetIndex = index + offset;
    if (targetIndex < 0 || targetIndex >= orderedItems.length || isPending) return;

    const nextItems = [...orderedItems];
    [nextItems[index], nextItems[targetIndex]] = [
      nextItems[targetIndex],
      nextItems[index],
    ];
    saveOrder(nextItems);
  }

  return (
    <div className="mt-2">
      <ul aria-label="List items" className="divide-y divide-line">
        {orderedItems.map((item, index) => (
          <li
            key={item.id}
            onDragOver={(event) => {
              event.preventDefault();
              event.dataTransfer.dropEffect = "move";
            }}
            onDrop={(event) => {
              event.preventDefault();
              const sourceId = event.dataTransfer.getData("text/plain") || draggedId;
              if (sourceId) moveItem(sourceId, item.id);
              setDraggedId(null);
            }}
            className={`flex items-center gap-2 ${draggedId === item.id ? "opacity-40" : ""}`}
          >
            <button
              type="button"
              draggable={!isPending}
              onDragStart={(event) => {
                setDraggedId(item.id);
                event.dataTransfer.effectAllowed = "move";
                event.dataTransfer.setData("text/plain", item.id);
              }}
              onDragEnd={() => setDraggedId(null)}
              aria-label={`Drag to reorder ${item.text}`}
              title="Drag to reorder"
              className="cursor-grab touch-none rounded px-1 py-2 text-muted hover:bg-surface focus-visible:outline-2 active:cursor-grabbing"
              disabled={isPending}
            >
              ⠿
            </button>
            <ItemRow id={item.id} text={item.text} done={item.done} />
            <div className="flex shrink-0 flex-col">
              <button
                type="button"
                aria-label={`Move ${item.text} up`}
                title="Move up"
                disabled={index === 0 || isPending}
                onClick={() => moveBy(index, -1)}
                className="rounded px-1 text-xs text-muted hover:bg-surface disabled:opacity-30"
              >
                ▲
              </button>
              <button
                type="button"
                aria-label={`Move ${item.text} down`}
                title="Move down"
                disabled={index === orderedItems.length - 1 || isPending}
                onClick={() => moveBy(index, 1)}
                className="rounded px-1 text-xs text-muted hover:bg-surface disabled:opacity-30"
              >
                ▼
              </button>
            </div>
          </li>
        ))}
      </ul>
      {isPending && <p className="mt-1 text-xs text-muted">Saving order…</p>}
      {error && <p role="alert" className="mt-1 text-sm text-danger">{error}</p>}
      {orderedItems.length > 1 && (
        <p className="mt-1 text-xs text-muted">
          Drag the ⠿ handle to reorder, or use the up/down controls.
        </p>
      )}
    </div>
  );
}
