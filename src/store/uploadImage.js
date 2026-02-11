import { create } from "zustand";
import { persist } from "zustand/middleware";

export const uploadImage = create(
  persist(
    (set) => ({
      Image: [],
      setImage: (payload) =>
        set((state) => ({
          Image: [...state.Image, payload],
        })),
      DeleteImages: (id) =>
        set((state) => ({
          Image: state.Image.filter((item) => item.id !== id),
        })),
    }),
    {
      name: "Imgstorage",
    },
  ),
);
