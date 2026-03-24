import { create } from "zustand";
import { persist } from "zustand/middleware";

// ==================== 全局状态 ====================
interface GlobalState {
  primaryColor: string;
  setColor: (color: string) => void;
}

const useGlobalStore = create<GlobalState>()(
  persist(
    (set) => ({
      primaryColor: "#247fff",
      setColor: (color) => set({ primaryColor: color }),
    }),
    {
      name: "primaryColor",
      partialize: (state) => ({ primaryColor: state.primaryColor }),
    }
  )
);

// ==================== 登录状态 ====================
type UserInfo = Record<string, any> | null;

interface LoginState {
  userInfo: UserInfo;
  setUserInfo: (info: UserInfo) => void;
  logout: () => void;
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
}

const useLoginStore = create<LoginState>()(
  persist(
    (set) => ({
      userInfo: null,
      setUserInfo: (info) => set({ userInfo: info }),
      logout: () => set({ userInfo: null }),
      _hasHydrated: false,
      setHasHydrated: (state) => set({ _hasHydrated: state }),
    }),
    {
      name: "userInfo",
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.setHasHydrated(true);
        }
      },
    }
  )
);

// ==================== 统一导出 ====================
export { useGlobalStore, useLoginStore };
