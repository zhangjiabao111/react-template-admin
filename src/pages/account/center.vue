<template>
  <div class="page-container">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card>
          <div class="user-profile">
            <div class="user-avatar">
              <el-avatar :size="100" :src="userInfo.avatar" />
            </div>
            <div class="user-name">{{ userInfo.nickname }}</div>
            <div class="user-desc">{{ userInfo.signature }}</div>
            <div class="user-tags">
              <el-tag v-for="tag in userInfo.tags" :key="tag" size="small" class="tag-item">
                {{ tag }}
              </el-tag>
            </div>
            <el-divider />
            <div class="user-info">
              <p>
                <el-icon><User /></el-icon> {{ userInfo.department }}
              </p>
              <p>
                <el-icon><Location /></el-icon> {{ userInfo.address }}
              </p>
            </div>
          </div>
        </el-card>
      </el-col>

      <el-col :span="16">
        <el-card>
          <el-tabs v-model="activeTab">
            <el-tab-pane label="文章" name="articles">
              <div class="article-list">
                <div v-for="article in articles" :key="article.id" class="article-item">
                  <h4>{{ article.title }}</h4>
                  <p class="article-desc">{{ article.desc }}</p>
                  <div class="article-meta">
                    <span
                      ><el-icon><View /></el-icon> {{ article.views }}</span
                    >
                    <span
                      ><el-icon><ChatDotRound /></el-icon> {{ article.comments }}</span
                    >
                    <span>{{ article.time }}</span>
                  </div>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="应用" name="applications">
              <div class="app-list">
                <el-row :gutter="20">
                  <el-col :span="8" v-for="app in applications" :key="app.id">
                    <el-card shadow="hover" class="app-card">
                      <div class="app-info">
                        <el-avatar :size="48" :src="app.icon" />
                        <div class="app-detail">
                          <div class="app-name">{{ app.name }}</div>
                          <div class="app-desc">{{ app.desc }}</div>
                        </div>
                      </div>
                    </el-card>
                  </el-col>
                </el-row>
              </div>
            </el-tab-pane>
            <el-tab-pane label="项目" name="projects">
              <div class="project-list">
                <el-row :gutter="20">
                  <el-col :span="12" v-for="project in projects" :key="project.id">
                    <el-card shadow="hover" class="project-card">
                      <div class="project-header">
                        <el-avatar :size="40" :src="project.cover" />
                        <span class="project-name">{{ project.name }}</span>
                      </div>
                      <p class="project-desc">{{ project.desc }}</p>
                      <div class="project-progress">
                        <span>进度</span>
                        <el-progress :percentage="project.progress" />
                      </div>
                    </el-card>
                  </el-col>
                </el-row>
              </div>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const activeTab = ref('articles')

const userInfo = {
  avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
  nickname: 'Serati Ma',
  signature: '海纳百川，有容乃大',
  tags: ['很有想法', '专注设计', '辣~', '大长腿', '川妹子', '海纳百川'],
  department: '交互专家',
  address: '浙江省杭州市',
}

const articles = [
  {
    id: 1,
    title: 'Alipay',
    desc: '那是一种内在的东西，他们到达不了，也无法触及的',
    views: 1234,
    comments: 56,
    time: '2小时前',
  },
  {
    id: 2,
    title: 'Angular',
    desc: '希望是一个好东西，也许是最好的，好东西是不会消亡的',
    views: 2345,
    comments: 78,
    time: '4小时前',
  },
  {
    id: 3,
    title: 'Ant Design',
    desc: '生命就像一盒巧克力，结果往往出人意料',
    views: 3456,
    comments: 90,
    time: '6小时前',
  },
]

const applications = [
  {
    id: 1,
    name: 'Alipay',
    desc: '那是一种内在的东西',
    icon: 'https://gw.alipayobjects.com/zos/rmsportal/WdGqmHpayyMjiEhcKoVE.png',
  },
  {
    id: 2,
    name: 'Angular',
    desc: '希望是一个好东西',
    icon: 'https://gw.alipayobjects.com/zos/rmsportal/zOsKZmFRdUtvpqCImOVY.png',
  },
  {
    id: 3,
    name: 'Ant Design',
    desc: '生命就像一盒巧克力',
    icon: 'https://gw.alipayobjects.com/zos/rmsportal/dURIMkkrRFpPgTuzkwnB.png',
  },
]

const projects = [
  {
    id: 1,
    name: 'Alipay',
    desc: '那是一种内在的东西，他们到达不了，也无法触及的',
    cover: 'https://gw.alipayobjects.com/zos/rmsportal/WdGqmHpayyMjiEhcKoVE.png',
    progress: 80,
  },
  {
    id: 2,
    name: 'Angular',
    desc: '希望是一个好东西，也许是最好的，好东西是不会消亡的',
    cover: 'https://gw.alipayobjects.com/zos/rmsportal/zOsKZmFRdUtvpqCImOVY.png',
    progress: 60,
  },
]
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;

  .user-profile {
    text-align: center;

    .user-avatar {
      margin-bottom: 20px;
    }

    .user-name {
      font-size: 20px;
      font-weight: bold;
      margin-bottom: 10px;
    }

    .user-desc {
      color: #909399;
      margin-bottom: 15px;
    }

    .user-tags {
      .tag-item {
        margin: 0 5px 5px 0;
      }
    }

    .user-info {
      text-align: left;
      color: #606266;

      p {
        margin: 10px 0;

        .el-icon {
          margin-right: 8px;
        }
      }
    }
  }

  .article-list {
    .article-item {
      padding: 20px 0;
      border-bottom: 1px solid #ebeef5;

      &:last-child {
        border-bottom: none;
      }

      h4 {
        margin: 0 0 10px 0;
        font-size: 16px;
      }

      .article-desc {
        color: #606266;
        margin-bottom: 10px;
      }

      .article-meta {
        color: #909399;
        font-size: 13px;

        span {
          margin-right: 20px;

          .el-icon {
            margin-right: 4px;
          }
        }
      }
    }
  }

  .app-card {
    margin-bottom: 20px;

    .app-info {
      display: flex;
      align-items: center;

      .app-detail {
        margin-left: 12px;

        .app-name {
          font-weight: bold;
          margin-bottom: 4px;
        }

        .app-desc {
          font-size: 12px;
          color: #909399;
        }
      }
    }
  }

  .project-card {
    margin-bottom: 20px;

    .project-header {
      display: flex;
      align-items: center;
      margin-bottom: 12px;

      .project-name {
        margin-left: 12px;
        font-weight: bold;
      }
    }

    .project-desc {
      color: #606266;
      font-size: 14px;
      margin-bottom: 12px;
    }

    .project-progress {
      display: flex;
      align-items: center;

      span {
        margin-right: 12px;
        font-size: 12px;
        color: #909399;
      }

      .el-progress {
        flex: 1;
      }
    }
  }
}
</style>
