import type { App } from 'vue'
import { permission, role } from './permission'

const directives = {
  permission,
  role,
}

export function setupDirectives(app: App) {
  Object.keys(directives).forEach((key) => {
    app.directive(key, directives[key as keyof typeof directives])
  })
}

export default directives
