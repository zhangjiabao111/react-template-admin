import {
  ProCard,
  StatisticCard,
  ProDescriptions,
} from "@ant-design/pro-components";
import React from "react";
import {
  Row,
  Col,
  Tag,
  Avatar,
  Timeline,
  Progress,
  Statistic,
  Card,
  Divider,
  Space,
} from "antd";
import {
  DollarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CarOutlined,
  UserOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  InboxOutlined,
  ProfileOutlined,
} from "@ant-design/icons";

const DetailPage: React.FC = () => {
  return (
    <div style={{ padding: "24px 0" }}>
      {/* 订单状态统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <StatisticCard
            chartPlacement="right"
            statistic={{
              title: "订单金额",
              value: 12680.0,
              prefix: "¥",
              precision: 2,
              icon: <DollarOutlined style={{ color: "#3f8600" }} />,
            }}
            chart={
              <div
                style={{
                  fontSize: 24,
                  color: "#3f8600",
                  fontWeight: "bold",
                }}
              >
                +12.5%
              </div>
            }
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatisticCard
            chartPlacement="right"
            statistic={{
              title: "订单状态",
              value: "处理中",
              icon: <ClockCircleOutlined style={{ color: "#1890ff" }} />,
            }}
            chart={
              <Tag
                color="processing"
                style={{ fontSize: 14, padding: "4px 12px" }}
              >
                进行中
              </Tag>
            }
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatisticCard
            chartPlacement="right"
            statistic={{
              title: "商品数量",
              value: 8,
              suffix: "件",
              icon: <InboxOutlined style={{ color: "#722ed1" }} />,
            }}
            chart={
              <Progress type="circle" percent={75} size={46} strokeWidth={8} />
            }
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatisticCard
            chartPlacement="right"
            statistic={{
              title: "物流进度",
              value: "派送中",
              icon: <CarOutlined style={{ color: "#eb2f96" }} />,
            }}
            chart={
              <Progress
                type="circle"
                percent={80}
                size={46}
                strokeWidth={8}
                strokeColor="#eb2f96"
              />
            }
          />
        </Col>
      </Row>

      {/* 退款申请信息 */}
      <ProCard
        title={
          <Space>
            <ProfileOutlined />
            <span style={{ fontWeight: 600 }}>退款申请</span>
          </Space>
        }
        headerBordered
        bordered
        style={{ marginBottom: 16 }}
      >
        <Row gutter={[32, 24]}>
          <Col xs={24} md={12}>
            <ProDescriptions column={1}>
              <ProDescriptions.Item label="取货单号">
                <span style={{ fontWeight: 500, color: "#1890ff" }}>
                  1000000000
                </span>
              </ProDescriptions.Item>
              <ProDescriptions.Item label="状态">
                <Tag color="success">已取货</Tag>
              </ProDescriptions.Item>
              <ProDescriptions.Item label="销售单号">
                1234123421
              </ProDescriptions.Item>
              <ProDescriptions.Item label="子订单">
                3214321432
              </ProDescriptions.Item>
            </ProDescriptions>
          </Col>
          <Col xs={24} md={12}>
            <ProDescriptions column={1}>
              <ProDescriptions.Item label="取货仓库">
                杭州仓 - A区01库
              </ProDescriptions.Item>
              <ProDescriptions.Item label="取货时间">
                2023-10-25 14:30:00
              </ProDescriptions.Item>
              <ProDescriptions.Item label="配送方式">
                顺丰快递
              </ProDescriptions.Item>
              <ProDescriptions.Item label="预计送达">
                2023-10-27 18:00前
              </ProDescriptions.Item>
            </ProDescriptions>
          </Col>
        </Row>
      </ProCard>

      {/* 用户信息 */}
      <ProCard
        title={
          <Space>
            <UserOutlined />
            <span style={{ fontWeight: 600 }}>用户信息</span>
          </Space>
        }
        headerBordered
        bordered
        style={{ marginBottom: 16 }}
      >
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} md={8} style={{ display: "flex", alignItems: "center" }}>
            <Avatar
              size={80}
              style={{
                backgroundColor: "#1890ff",
                marginRight: 16,
                fontSize: 32,
              }}
            >
              付
            </Avatar>
            <div>
              <h3 style={{ marginBottom: 4, fontSize: 18 }}>付小小</h3>
              <Tag color="blue">VIP会员</Tag>
              <p style={{ color: "#666", margin: "8px 0 0 0" }}>
                <PhoneOutlined style={{ marginRight: 8 }} />
                181****0000
              </p>
            </div>
          </Col>
          <Col xs={24} md={16}>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Card size="small" type="inner">
                  <Statistic
                    title="订单总数"
                    value={128}
                    suffix="单"
                    valueStyle={{ color: "#1890ff" }}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12}>
                <Card size="small" type="inner">
                  <Statistic
                    title="累计消费"
                    value={68520}
                    prefix="¥"
                    valueStyle={{ color: "#3f8600" }}
                  />
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
        <Divider style={{ margin: "20px 0" }} />
        <Row gutter={[32, 16]}>
          <Col xs={24} md={12}>
            <ProDescriptions column={1}>
              <ProDescriptions.Item label="常用快递">
                <Tag icon={<CarOutlined />} color="geekblue">
                  菜鸟仓储
                </Tag>
              </ProDescriptions.Item>
              <ProDescriptions.Item label="备注">无</ProDescriptions.Item>
            </ProDescriptions>
          </Col>
          <Col xs={24} md={12}>
            <ProDescriptions column={1}>
              <ProDescriptions.Item
                label={
                  <span>
                    <EnvironmentOutlined style={{ marginRight: 4 }} />
                    取货地址
                  </span>
                }
              >
                浙江省杭州市西湖区万塘路18号黄龙时代广场A座
              </ProDescriptions.Item>
            </ProDescriptions>
          </Col>
        </Row>
      </ProCard>

      {/* 物流进度 */}
      <ProCard
        title={
          <Space>
            <CarOutlined />
            <span style={{ fontWeight: 600 }}>物流进度</span>
          </Space>
        }
        headerBordered
        bordered
        style={{ marginBottom: 16 }}
      >
        <Row gutter={[24, 24]}>
          <Col xs={24} md={14}>
            <Timeline
              mode="left"
              items={[
                {
                  dot: (
                    <CheckCircleOutlined
                      style={{ color: "#52c41a", fontSize: 16 }}
                    />
                  ),
                  children: (
                    <div>
                      <p style={{ fontWeight: 500, margin: 0 }}>快件已派送</p>
                      <p style={{ color: "#666", margin: "4px 0" }}>
                        快递员 张师傅 138****5678 正在派送
                      </p>
                      <p style={{ color: "#999", fontSize: 12, margin: 0 }}>
                        2023-10-26 09:00:00
                      </p>
                    </div>
                  ),
                },
                {
                  dot: (
                    <CheckCircleOutlined
                      style={{ color: "#52c41a", fontSize: 16 }}
                    />
                  ),
                  children: (
                    <div>
                      <p style={{ fontWeight: 500, margin: 0 }}>
                        快件已到达杭州集散中心
                      </p>
                      <p style={{ color: "#666", margin: "4px 0" }}>
                        快件正在分拣中
                      </p>
                      <p style={{ color: "#999", fontSize: 12, margin: 0 }}>
                        2023-10-26 06:30:00
                      </p>
                    </div>
                  ),
                },
                {
                  dot: (
                    <CheckCircleOutlined
                      style={{ color: "#52c41a", fontSize: 16 }}
                    />
                  ),
                  children: (
                    <div>
                      <p style={{ fontWeight: 500, margin: 0 }}>
                        快件已发往杭州
                      </p>
                      <p style={{ color: "#666", margin: "4px 0" }}>运输中</p>
                      <p style={{ color: "#999", fontSize: 12, margin: 0 }}>
                        2023-10-25 22:18:00
                      </p>
                    </div>
                  ),
                },
                {
                  dot: (
                    <CheckCircleOutlined
                      style={{ color: "#52c41a", fontSize: 16 }}
                    />
                  ),
                  children: (
                    <div>
                      <p style={{ fontWeight: 500, margin: 0 }}>快件已揽收</p>
                      <p style={{ color: "#666", margin: "4px 0" }}>
                        菜鸟仓储已揽收
                      </p>
                      <p style={{ color: "#999", fontSize: 12, margin: 0 }}>
                        2023-10-25 15:30:00
                      </p>
                    </div>
                  ),
                },
                {
                  dot: (
                    <ClockCircleOutlined
                      style={{ color: "#1890ff", fontSize: 16 }}
                    />
                  ),
                  children: (
                    <div>
                      <p style={{ fontWeight: 500, margin: 0 }}>商家已发货</p>
                      <p style={{ color: "#666", margin: "4px 0" }}>
                        等待快递员揽收
                      </p>
                      <p style={{ color: "#999", fontSize: 12, margin: 0 }}>
                        2023-10-25 14:30:00
                      </p>
                    </div>
                  ),
                },
              ]}
            />
          </Col>
          <Col xs={24} md={10}>
            <Card title="物流信息" size="small">
              <Space
                direction="vertical"
                size="middle"
                style={{ width: "100%" }}
              >
                <div>
                  <p style={{ color: "#666", margin: 0 }}>承运公司</p>
                  <p style={{ fontWeight: 500, margin: "4px 0" }}>顺丰速运</p>
                </div>
                <div>
                  <p style={{ color: "#666", margin: 0 }}>物流单号</p>
                  <p
                    style={{
                      fontWeight: 500,
                      margin: "4px 0",
                      color: "#1890ff",
                    }}
                  >
                    SF1234567890123
                  </p>
                </div>
                <div>
                  <p style={{ color: "#666", margin: 0 }}>当前位置</p>
                  <p style={{ fontWeight: 500, margin: "4px 0" }}>
                    杭州市西湖区
                  </p>
                </div>
                <Progress percent={80} strokeColor="#52c41a" status="active" />
              </Space>
            </Card>
          </Col>
        </Row>
      </ProCard>

      {/* 商品清单 */}
      <ProCard
        title={
          <Space>
            <InboxOutlined />
            <span style={{ fontWeight: 600 }}>商品清单</span>
          </Space>
        }
        headerBordered
        bordered
      >
        <Row gutter={[16, 16]}>
          {[
            {
              name: "iPhone 15 Pro Max",
              spec: "256G 钛金属黑",
              price: 9999,
              num: 1,
            },
            { name: "AirPods Pro 2", spec: "USB-C版", price: 1899, num: 2 },
            {
              name: "Apple Watch Ultra 2",
              spec: "49mm 钛金属",
              price: 6499,
              num: 1,
            },
            { name: "MagSafe充电器", spec: "15W无线快充", price: 329, num: 3 },
          ].map((item, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card
                hoverable
                size="small"
                style={{ height: "100%" }}
                cover={
                  <div
                    style={{
                      height: 120,
                      background: `linear-gradient(135deg, ${
                        ["#667eea", "#f093fb", "#4facfe", "#43e97b"][index]
                      } 0%, ${
                        ["#764ba2", "#f5576c", "#00c6fb", "#00c9ff"][index]
                      } 100%)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: 32,
                    }}
                  >
                    <InboxOutlined />
                  </div>
                }
              >
                <Card.Meta
                  title={item.name}
                  description={
                    <div>
                      <p style={{ margin: "4px 0", color: "#666" }}>
                        {item.spec}
                      </p>
                      <p style={{ margin: "4px 0" }}>
                        <span style={{ color: "#ff4d4f", fontWeight: 600 }}>
                          ¥{item.price}
                        </span>
                        <span style={{ float: "right", color: "#666" }}>
                          x{item.num}
                        </span>
                      </p>
                    </div>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      </ProCard>
    </div>
  );
};

export default DetailPage;
