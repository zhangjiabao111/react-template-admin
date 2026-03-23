import React, { useRef, useCallback } from "react";
import { EllipsisOutlined, PlusOutlined } from "@ant-design/icons";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import { ProTable, TableDropdown } from "@ant-design/pro-components";
import { Button, Dropdown, Space, Tag } from "antd";
import { getTable, TableItem } from "@services/table";
import { delay } from "@utils/func";

const STATE_MAP = {
  open: { text: "未解决", status: "Error" as const },
  closed: { text: "已解决", status: "Success" as const, disabled: true },
  processing: { text: "解决中", status: "Processing" as const },
};

const columns: ProColumns<TableItem>[] = [
  { dataIndex: "index", valueType: "indexBorder", width: 48 },
  {
    title: "标题",
    dataIndex: "title",
    copyable: true,
    ellipsis: true,
    tip: "标题过长会自动收缩",
    formItemProps: { rules: [{ required: true, message: "此项为必填项" }] },
  },
  {
    title: "状态",
    dataIndex: "state",
    filters: true,
    onFilter: true,
    valueType: "select",
    valueEnum: STATE_MAP,
  },
  {
    title: "标签",
    dataIndex: "labels",
    search: false,
    render: (_, record) => (
      <Space>
        {record.labels.map(({ name, color }) => (
          <Tag color={color} key={name}>
            {name}
          </Tag>
        ))}
      </Space>
    ),
  },
  {
    title: "创建时间",
    dataIndex: "created_at",
    valueType: "date",
    sorter: true,
    hideInSearch: true,
  },
  {
    title: "创建时间",
    dataIndex: "created_at",
    valueType: "dateRange",
    hideInTable: true,
    search: { transform: ([startTime, endTime]) => ({ startTime, endTime }) },
  },
  {
    title: "操作",
    valueType: "option",
    key: "option",
    render: (_, record, __, action) => [
      <a key="edit" onClick={() => action?.startEditable?.(record.id)}>
        编辑
      </a>,
      <a key="view">查看</a>,
      <TableDropdown
        key="more"
        onSelect={() => action?.reload()}
        menus={[
          { key: "copy", name: "复制" },
          { key: "delete", name: "删除" },
        ]}
      />,
    ],
  },
];

const dropdownItems = [
  { label: "批量导出", key: "export" },
  { label: "批量删除", key: "batch-delete" },
];

const TablePage: React.FC = () => {
  const actionRef = useRef<ActionType>();

  const fetchData = useCallback(async () => {
    await delay(500);
    const res = await getTable();
    return { data: res.data, success: res.code === 200 };
  }, []);

  return (
    <ProTable<TableItem>
      columns={columns}
      actionRef={actionRef}
      cardBordered
      request={fetchData}
      editable={{ type: "multiple" }}
      rowKey="id"
      search={{ labelWidth: "auto" }}
      headerTitle="数据列表"
      toolBarRender={() => [
        <Button
          key="add"
          icon={<PlusOutlined />}
          onClick={() => actionRef.current?.reload()}
          type="primary"
        >
          新建
        </Button>,
        <Dropdown key="more" menu={{ items: dropdownItems }}>
          <Button icon={<EllipsisOutlined />} />
        </Dropdown>,
      ]}
    />
  );
};

export default TablePage;
