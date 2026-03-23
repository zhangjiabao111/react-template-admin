import { faker } from "@faker-js/faker";

export interface TableItem {
  id: string;
  number: number;
  title: string;
  created_at: string;
  updated_at: string;
  state: "open" | "closed" | "processing";
  labels: { name: string; color: string }[];
}

export interface TableResponse {
  data: TableItem[];
  code: number;
}

export async function getTable(count = 10): Promise<TableResponse> {
  const data: TableItem[] = Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    number: faker.number.int({ max: 1000 }),
    title: faker.commerce.productName(),
    created_at: faker.date.past().toISOString(),
    updated_at: faker.date.recent().toISOString(),
    state: faker.helpers.arrayElement(["open", "closed", "processing"]),
    labels: Array.from(
      { length: faker.helpers.arrayElement([1, 2, 3]) },
      () => ({
        name: faker.commerce.productAdjective(),
        color: faker.color.rgb(),
      })
    ),
  }));

  return { data, code: 200 };
}
