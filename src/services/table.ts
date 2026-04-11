const generateMockData = () => {
  const states = ['open', 'closed', 'processing']
  const labelNames = ['重要', '紧急', '优化', 'Bug', '功能', '文档']

  return Array.from({ length: 10 }, (_, i) => ({
    id: `id-${i}-${Date.now()}`,
    number: 1000 + i,
    title: `示例任务标题 ${i + 1} - 这是一个用于演示的数据项`,
    state: states[Math.floor(Math.random() * states.length)],
    labels: Array.from({ length: Math.floor(Math.random() * 2) + 1 }, () => ({
      name: labelNames[Math.floor(Math.random() * labelNames.length)],
      color: `#${Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, '0')}`,
    })),
    created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString(),
  }))
}

export async function getTableData() {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return {
    data: generateMockData(),
    code: 200,
  }
}

export async function getDetailData(id: string) {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return {
    data: {
      id,
      title: '详情数据',
      content: '这是详情内容',
    },
    code: 200,
  }
}
