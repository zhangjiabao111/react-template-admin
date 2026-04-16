import { defineStore } from "pinia";

interface GlobalState {
  primaryColor: string;
}

export const useGlobalStore = defineStore("global", {
  state: (): GlobalState => ({
    primaryColor: "#247fff",
  }),

  actions: {
    setColor(color: string) {
      this.primaryColor = color;
    },
  },

  persist: {
    key: "primaryColor",
    paths: ["primaryColor"],
  },
});
