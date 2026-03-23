import React from "react";
import { ProCard, ProDescriptions } from "@ant-design/pro-components";
import {
  Steps,
  Timeline,
  Tag,
  Avatar,
  Row,
  Col,
  Statistic,
  Divider,
  Space,
} from "antd";
import {
  UserOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  ShoppingOutlined,
  CarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
} from "@ant-design/icons";

const { Step } = Steps;

const DetailPage: React.FC = () => {
  return (
    <ProCard wrap gutter={[16, 16]}>
      {/* 顶部进度条 */}
      <ProCard colSpan={24} title="订单进度" style={{ marginBottom: 16 }}>
        <Steps current={2}>
          <Step
            title="提交申请"
            description="2024-01-15 10:30"
            icon={<FileTextOutlined />}
          />
          <Step
            title="审核中"
            description="2024-01-15 11:00"
            icon={<ClockCircleOutlined />}
          />
          <Step
            title="已取货"
            description="2024-01-16 09:00"
            icon={<CheckCircleOutlined />}
          />
          <Step
            title="退款完成"
            description="待处理"
            icon={<ShoppingOutlined />}
          />
        </Steps>
      </ProCard>

      {/* 退款申请信息 */}
      <ProCard colSpan={16} title="退款申请信息" hoverable>
        <ProDescriptions column={2}>
          <ProDescriptions.Item label="取货单号">
            1000000000
          </ProDescriptions.Item>
          <ProDescriptions.Item label="状态">
            <Tag color="success">已取货</Tag>
          </ProDescriptions.Item>
          <ProDescriptions.Item label="销售单号">
            1234123421
          </ProDescriptions.Item>
          <ProDescriptions.Item label="子订单">3214321432</ProDescriptions.Item>
          <ProDescriptions.Item label="退款金额" valueType="money">
            299.00
          </ProDescriptions.Item>
          <ProDescriptions.Item label="申请时间">
            2024-01-15 10:30:00
          </ProDescriptions.Item>
          <ProDescriptions.Item label="退款原因" span={2}>
            商品质量问题，与描述不符，需要退款处理
          </ProDescriptions.Item>
        </ProDescriptions>
      </ProCard>

      {/* 用户信息卡片 */}
      <ProCard colSpan={8} title="用户信息" hoverable>
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <Avatar
            size={64}
            icon={<UserOutlined />}
            style={{ backgroundColor: "#1890ff" }}
          />
          <h3 style={{ marginTop: 12, marginBottom: 4 }}>付小小</h3>
          <Tag color="blue">VIP用户</Tag>
        </div>
        <Divider style={{ margin: "12px 0" }} />
        <Row gutter={[0, 12]}>
          <Col span={24}>
            <PhoneOutlined style={{ marginRight: 8, color: "#1890ff" }} />
            18100000000
          </Col>
          <Col span={24}>
            <CarOutlined style={{ marginRight: 8, color: "#52c41a" }} />
            菜鸟仓储
          </Col>
          <Col span={24}>
            <EnvironmentOutlined style={{ marginRight: 8, color: "#faad14" }} />
            浙江省杭州市西湖区万塘路18号
          </Col>
        </Row>
      </ProCard>

      {/* 商品信息 */}
      <ProCard colSpan={24} title="商品信息" hoverable>
        <Row gutter={16} align="middle">
          <Col span={4}>
            <img
              src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"
              alt="商品图片"
              style={{ width: "100%", borderRadius: 8 }}
            />
          </Col>
          <Col span={14}>
            <h4 style={{ marginBottom: 8 }}>iPhone 15 Pro Max 256GB 钛金属</h4>
            <p style={{ color: "#666", marginBottom: 8 }}>
              颜色：钛金属 | 存储：256GB | 版本：国行
            </p>
            <Space>
              <Tag color="blue">7天无理由</Tag>
              <Tag color="green">正品保证</Tag>
              <Tag color="orange">运费险</Tag>
            </Space>
          </Col>
          <Col span={6} style={{ textAlign: "right" }}>
            <Statistic title="单价" value={9999} prefix="¥" precision={2} />
            <div style={{ color: "#666", marginTop: 8 }}>数量：1</div>
          </Col>
        </Row>
      </ProCard>

      {/* 操作记录 */}
      <ProCard colSpan={12} title="操作记录" hoverable>
        <Timeline
          items={[
            {
              color: "green",
              children: (
                <>
                  <p style={{ marginBottom: 4 }}>取货完成</p>
                  <p style={{ color: "#999", fontSize: 12 }}>
                    2024-01-16 09:00:00
                  </p>
                </>
              ),
            },
            {
              color: "blue",
              children: (
                <>
                  <p style={{ marginBottom: 4 }}>审核通过，等待取货</p>
                  <p style={{ color: "#999", fontSize: 12 }}>
                    2024-01-15 14:30:00
                  </p>
                </>
              ),
            },
            {
              color: "gray",
              children: (
                <>
                  <p style={{ marginBottom: 4 }}>提交退款申请</p>
                  <p style={{ color: "#999", fontSize: 12 }}>
                    2024-01-15 10:30:00
                  </p>
                </>
              ),
            },
          ]}
        />
      </ProCard>

      {/* 物流信息 */}
      <ProCard colSpan={12} title="物流信息" hoverable>
        <ProDescriptions column={1}>
          <ProDescriptions.Item label="物流公司">顺丰速运</ProDescriptions.Item>
          <ProDescriptions.Item label="物流单号">
            SF1234567890123
          </ProDescriptions.Item>
          <ProDescriptions.Item label="发货时间">
            2024-01-15 16:00:00
          </ProDescriptions.Item>
          <ProDescriptions.Item label="收货时间">
            2024-01-16 09:00:00
          </ProDescriptions.Item>
          <ProDescriptions.Item label="物流状态">
            <Tag color="success">已签收</Tag>
          </ProDescriptions.Item>
        </ProDescriptions>
      </ProCard>
    </ProCard>
  );
};

export default DetailPage;
