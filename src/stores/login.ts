import { defineStore } from "pinia";

type Info = Record<string, any> | null;

interface LoginState {
  userInfo: Info;
}

export const useLoginStore = defineStore("login", {
  state: (): LoginState => ({
    userInfo: null,
  }),

  actions: {
    setUserInfo(info: Info) {
      this.userInfo = info;
    },
  },

  persist: {
    key: "userInfo",
    paths: ["userInfo"],
  },
});
