// menu-tree-helper.ts
import { sidebarData } from './data/sidebar-data'

export type TreeNode = {
  value: string
  label: string
  children?: TreeNode[]
}

export function buildMenuTree(): TreeNode[] {
  return sidebarData.navGroups
    .filter((group) => !group.hidden)
    .map((group) => ({
      value: group.id,
      label: group.title,
      children: group.items
        ? group.items.filter((item) => !item.hidden).map(mapItemToTreeNode)
        : [], // <-- pakai [] jika tidak ada items
    }))
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapItemToTreeNode(item: any): TreeNode {
  return {
    value: item.id,
    label: item.title,
    children: item.items
      ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        item.items.filter((child: any) => !child.hidden).map(mapItemToTreeNode)
      : [], // <--- pastikan array, bukan undefined
  }
}
