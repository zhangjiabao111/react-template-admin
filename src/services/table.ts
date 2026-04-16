export interface TableItem {
  id: string;
  number: number;
  title: string;
  state: "open" | "closed" | "processing";
  created_at: string;
  updated_at: string;
  labels: {
    name: string;
    color: string;
  }[];
}

export async function getTable(): Promise<{ data: TableItem[]; code: number }> {
  const states: TableItem["state"][] = ["open", "closed", "processing"];
  
  const data: TableItem[] = new Array(10).fill(null).map((_, index) => ({
    id: `id-${index + 1}`,
    number: Math.floor(Math.random() * 10000),
    title: `产品 ${index + 1} - ${["高级", "标准", "基础"][index % 3]}版`,
    created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    state: states[Math.floor(Math.random() * states.length)],
    labels: new Array(Math.floor(Math.random() * 2) + 1).fill(null).map(() => ({
      name: ["重要", "紧急", "普通"][Math.floor(Math.random() * 3)],
      color: ["#f56c6c", "#e6a23c", "#409eff"][Math.floor(Math.random() * 3)],
    })),
  }));

  return {
    data,
    code: 200,
  };
}
