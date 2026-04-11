import type { Directive, DirectiveBinding } from 'vue'
import { useUserStore } from '@/store/modules/user'

// 权限指令 v-permission
export const permission: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    const { value } = binding
    const userStore = useUserStore()
    const permissions = userStore.permissions

    if (value && value instanceof Array) {
      if (value.length > 0) {
        const hasPermission = permissions.some((permission) => {
          return value.includes(permission)
        })

        if (!hasPermission) {
          el.parentNode && el.parentNode.removeChild(el)
        }
      }
    } else {
      throw new Error(`need permissions! Like v-permission="['user:add','user:edit']"`)
    }
  },
}

// 角色指令 v-role
export const role: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    const { value } = binding
    const userStore = useUserStore()
    const roles = userStore.roles

    if (value && value instanceof Array) {
      if (value.length > 0) {
        const hasRole = roles.some((role) => {
          return value.includes(role)
        })

        if (!hasRole) {
          el.parentNode && el.parentNode.removeChild(el)
        }
      }
    } else {
      throw new Error(`need roles! Like v-role="['admin','editor']"`)
    }
  },
}
