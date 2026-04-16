<template>
  <div class="account-center">
    <el-row :gutter="20">
      <el-col :xs="24" :sm="24" :md="8" :lg="7">
        <el-card class="user-card">
          <div class="user-avatar-wrapper">
            <el-avatar :size="120" :src="avatarUrl" class="user-avatar" />
          </div>
          <div class="user-info">
            <h2 class="user-name">vue3-template-admin</h2>
            <p class="user-desc">海纳百川，有容乃大</p>
            <div class="user-tags">
              <el-tag type="primary">管理员</el-tag>
              <el-tag>开发部</el-tag>
            </div>
          </div>
          <el-divider />
          <div class="user-stats">
            <div class="stat-item">
              <div class="stat-value">56</div>
              <div class="stat-label">文章</div>
            </div>
            <el-divider direction="vertical" />
            <div class="stat-item">
              <div class="stat-value">8</div>
              <div class="stat-label">标签</div>
            </div>
            <el-divider direction="vertical" />
            <div class="stat-item">
              <div class="stat-value">2.3k</div>
              <div class="stat-label">粉丝</div>
            </div>
          </div>
        </el-card>

        <el-card class="contact-card" style="margin-top: 20px">
          <template #header>
            <span>联系方式</span>
          </template>
          <div class="contact-list">
            <div class="contact-item">
              <el-icon class="contact-icon"><User /></el-icon>
              <span class="contact-label">用户名：</span>
              <span class="contact-value">admin</span>
            </div>
            <div class="contact-item">
              <el-icon class="contact-icon"><Phone /></el-icon>
              <span class="contact-label">手机号：</span>
              <span class="contact-value">138****0000</span>
            </div>
            <div class="contact-item">
              <el-icon class="contact-icon"><Message /></el-icon>
              <span class="contact-label">邮箱：</span>
              <span class="contact-value">admin@example.com</span>
            </div>
            <div class="contact-item">
              <el-icon class="contact-icon"><OfficeBuilding /></el-icon>
              <span class="contact-label">所属部门：</span>
              <span class="contact-value">技术部</span>
            </div>
            <div class="contact-item">
              <el-icon class="contact-icon"><Location /></el-icon>
              <span class="contact-label">地址：</span>
              <span class="contact-value">北京市朝阳区</span>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="24" :md="16" :lg="17">
        <el-tabs v-model="activeTab" class="info-tabs">
          <el-tab-pane label="个人信息" name="profile">
            <el-card>
              <el-descriptions title="个人简介" :column="1" border>
                <el-descriptions-item label="个人简介">
                  专注于前端技术，热爱开源，喜欢分享。熟悉 Vue、React 等主流前端框架，
                  擅长构建高性能的 Web 应用。
                </el-descriptions-item>
              </el-descriptions>
              <el-descriptions :column="2" border style="margin-top: 20px">
                <el-descriptions-item label="姓名">张三</el-descriptions-item>
                <el-descriptions-item label="性别">男</el-descriptions-item>
                <el-descriptions-item label="工号">A0001</el-descriptions-item>
                <el-descriptions-item label="职位">高级前端工程师</el-descriptions-item>
                <el-descriptions-item label="入职日期">2021-03-15</el-descriptions-item>
                <el-descriptions-item label="部门">技术部 - 前端组</el-descriptions-item>
              </el-descriptions>
            </el-card>
          </el-tab-pane>

          <el-tab-pane label="技能标签" name="skills">
            <el-card>
              <div class="skills-section">
                <h4 class="skills-title">前端技术</h4>
                <div class="skills-list">
                  <el-tag type="primary" size="large">Vue 3</el-tag>
                  <el-tag type="primary" size="large">TypeScript</el-tag>
                  <el-tag type="primary" size="large">Element Plus</el-tag>
                  <el-tag type="primary" size="large">Pinia</el-tag>
                  <el-tag size="large">React</el-tag>
                  <el-tag size="large">Vue 2</el-tag>
                  <el-tag size="large">Webpack</el-tag>
                  <el-tag size="large">Vite</el-tag>
                </div>
              </div>
              <div class="skills-section">
                <h4 class="skills-title">后端技术</h4>
                <div class="skills-list">
                  <el-tag size="large">Node.js</el-tag>
                  <el-tag size="large">Express</el-tag>
                  <el-tag size="large">MySQL</el-tag>
                  <el-tag size="large">MongoDB</el-tag>
                  <el-tag size="large">Redis</el-tag>
                </div>
              </div>
              <div class="skills-section">
                <h4 class="skills-title">其他技能</h4>
                <div class="skills-list">
                  <el-tag size="large">Git</el-tag>
                  <el-tag size="large">Docker</el-tag>
                  <el-tag size="large">CI/CD</el-tag>
                  <el-tag size="large">Linux</el-tag>
                  <el-tag size="large">Nginx</el-tag>
                </div>
              </div>
            </el-card>
          </el-tab-pane>
        </el-tabs>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { User, Phone, Message, OfficeBuilding, Location } from "@element-plus/icons-vue";

const avatarUrl =
  "https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png";

const activeTab = ref("profile");
</script>

<style scoped lang="scss">
.account-center {
  width: 100%;
}

.user-card {
  text-align: center;

  .user-avatar-wrapper {
    padding: 20px 0;
  }

  .user-avatar {
    border: 4px solid #f0f2f5;
  }

  .user-name {
    font-size: 20px;
    font-weight: bold;
    margin: 0 0 8px 0;
    color: #333;
  }

  .user-desc {
    font-size: 14px;
    color: #666;
    margin: 0 0 16px 0;
  }

  .user-tags {
    display: flex;
    justify-content: center;
    gap: 8px;
  }

  .user-stats {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 10px 0;
  }

  .stat-item {
    text-align: center;

    .stat-value {
      font-size: 24px;
      font-weight: bold;
      color: #409eff;
    }

    .stat-label {
      font-size: 12px;
      color: #999;
      margin-top: 4px;
    }
  }
}

.contact-card {
  .contact-list {
    .contact-item {
      display: flex;
      align-items: center;
      padding: 10px 0;

      & + & {
        border-top: 1px solid #f0f0f0;
      }

      .contact-icon {
        color: #409eff;
        margin-right: 8px;
      }

      .contact-label {
        color: #999;
        width: 70px;
      }

      .contact-value {
        color: #333;
        flex: 1;
      }
    }
  }
}

.info-tabs {
  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__content) {
    padding-top: 20px;
  }
}

.skills-section {
  & + & {
    margin-top: 24px;
  }

  .skills-title {
    font-size: 16px;
    font-weight: bold;
    margin: 0 0 16px 0;
    color: #333;
  }

  .skills-list {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;

    :deep(.el-tag) {
      margin-right: 0;
    }
  }
}
</style>
