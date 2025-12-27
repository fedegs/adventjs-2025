type TreeNode = {
  value: string
  left?: TreeNode
  right?: TreeNode
}

export function isTreesSynchronized(
  tree1?: TreeNode,
  tree2?: TreeNode
): [boolean, string] {
  const rootValue = tree1?.value ?? ''

  function areMirrors(tree1?: TreeNode, tree2?: TreeNode): boolean {
    if (!tree1 && !tree2) return true

    if (!tree1 || !tree2) return false

    if (tree1.value !== tree2.value) return false

    return (
      areMirrors(tree1.left, tree2.right) &&
      areMirrors(tree1.right, tree2.left)
    )
  }

  return [areMirrors(tree1, tree2), rootValue]
}