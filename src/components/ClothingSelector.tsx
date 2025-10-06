import type { ClothingItem } from "@/types/clothing";

export function ClothingSelector({
  clothes,
  selected,
  onSelect,
}: {
  clothes: ClothingItem[];
  selected: ClothingItem | null;
  onSelect: (item: ClothingItem) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {clothes.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item)}
          className={`flex flex-col items-center p-2 rounded transition border-2 ${
            selected?.id === item.id
              ? "border-green-400 bg-gray-800"
              : "border-transparent hover:border-gray-600"
          }`}
        >
          <img
            src={item.thumbnail}
            alt={item.name}
            className="h-24 w-full object-contain mb-2"
            draggable={false}
          />
          <span className="text-sm font-medium">{item.name}</span>
        </button>
      ))}
    </div>
  );
}