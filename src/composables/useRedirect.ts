import { ref } from 'vue'
import { useRouter, type RouteLocationRaw } from 'vue-router'

export function useRedirect() {
  const router = useRouter()
  const redirectPath = ref<string>('/')

  const setRedirect = (path: string) => {
    redirectPath.value = path
  }

  const redirect = (options?: RouteLocationRaw) => {
    if (options) {
      router.push(options)
    } else {
      router.push(redirectPath.value)
    }
  }

  const redirectBack = () => {
    router.back()
  }

  return {
    redirectPath,
    setRedirect,
    redirect,
    redirectBack,
  }
}
