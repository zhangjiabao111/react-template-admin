import type { App } from 'vue'
import type { Directive, DirectiveBinding } from 'vue'
import { useLoginStore } from '@store/login'

export const permission: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    const { value } = binding
    const loginStore = useLoginStore()
    const role = loginStore.userRole

    if (value && value instanceof Array && value.length > 0) {
      const permissionRoles = value
      const hasPermission = permissionRoles.includes(role)

      if (!hasPermission) {
        el.parentNode?.removeChild(el)
      }
    } else {
      throw new Error("need roles! Like v-permission=\"['admin','editor']\"")
    }
  },
}

export function setupPermissionDirective(app: App) {
  app.directive('permission', permission)
}
