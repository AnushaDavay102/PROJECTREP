export type ClothingItem = {
  id: string;
  name: string;
  thumbnail: string; // e.g. '/assets/clothes/tshirt-thumb.png'
  model: string;     // e.g. '/assets/clothes/tshirt.glb'
  tags?: string[];
};