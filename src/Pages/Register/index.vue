<template>
    <div class="problem-detail" style="display: flex;height: 100%;">
        <div class="problem-left" style="margin-right: 20px;flex: 4;">
            <el-card style="border-radius: 20px;padding: 10px;" shadow="never">
                <div class="problem-header" style="color: rgb(107, 114, 128);font-size: 14px;margin-bottom: 10px;">
                    {{ problemDetail.problem.path }}
                </div>
                <div style="font-size: 20px;font-weight: bold;margin-bottom: 10px;">
                    {{ problemDetail.problem.title }}
                </div>
                <div style="margin-bottom: 15px;">
                    <el-tag style="margin-right: 10px;border-radius: 8px;" v-for="item in problemDetail.problem.tags"
                        :style="{ backgroundColor: item.color }">{{ item.name
                        }}</el-tag>
                </div>
                <div style="display: flex;margin-bottom: 20px;">
                    <div style="display: flex; margin-right: 10px;">
                        <el-icon>
                            <Pointer />
                        </el-icon>
                        <div>提交次数：{{ problemDetail.problem.statistics.submissions }}</div>
                    </div>
                    <div style="display: flex;">
                        <el-icon><Select /></el-icon>
                        <div>通过率：{{ problemDetail.problem.statistics.acceptance_rate }}</div>
                    </div>
                </div>
                <div style="letter-spacing: 0.05em; line-height: 1.6;margin-bottom: 10px;">{{
                    problemDetail.problem.description }}</div>
                <div style="margin-bottom: 20px;" v-for="(testCase, index) in problemDetail.test_cases">
                    <div style="font-size: 20px;font-weight: bold;margin-bottom: 15px;">示例{{ index + 1 }}：</div>
                    <div
                        style="margin-bottom:10px;background-color: rgb(229, 231, 235);padding: 10px;border-radius: 10px;">
                        <div style="margin-bottom: 5px;">输入：nums = {{ testCase.input.nums }},target = {{
                            testCase.input.target }}</div>
                        <div style="margin-bottom: 5px;">输出：{{ testCase.expected_output }}</div>
                        <div>解释：{{ testCase.explanation }}</div>
                    </div>
                </div>
                <div>
                    <div style="font-weight: bold;font-size: 20px; margin-bottom: 20px;">提示:</div>
                    <div style="margin-bottom: 50px;">
                        <table>
                            <li style="margin-bottom: 5px;" v-for="hint in problemDetail.hints">{{ hint }}</li>
                        </table>
                    </div>
                </div>
                <div class="problem-bottom" style="display: flex;justify-content: space-between;">
                    <div style="display: flex;">
                        <div>
                            <el-icon>
                                <Back />
                            </el-icon>
                            上一题
                        </div>
                        <div>
                            下一题
                            <el-icon>
                                <Right />
                            </el-icon>
                        </div>
                    </div>
                    <div>
                        <el-icon>
                            <Star />
                        </el-icon>
                        <el-icon>
                            <Plus />
                        </el-icon>
                    </div>
                </div>
            </el-card>

        </div>
        <div class="problem-right" style="flex: 6;height: 100%;">
            <el-card shadow="never" style="border-radius: 20px;height: 100%;">
                <template #header>
                    <div class="card-header" style="display: flex;justify-content:space-between;align-items: center;">
                        <div class="header-left">
                            <el-select v-model="selectLanguage" placeholder="Select" style="width: 180px">
                                <el-option v-for="item in languageOptions" :key="item.id" :value="item.name" />
                            </el-select>
                        </div>
                        <div class="header-right" style="display: flex;">
                            <el-icon style="margin-right: 20px;font-size: 20px;">
                                <Sunny />
                            </el-icon>
                            <el-icon style="margin-right: 20px; font-size: 20px;">
                                <FullScreen />
                            </el-icon>
                            <el-icon>
                                <Setting />
                            </el-icon>
                        </div>
                    </div>

                </template>
                <div style="height: 100%;width: 100%;">
                    <CodeEditor v-model="code" :language="selectLanguage" @change="handleEditorChange" />
                </div>
                <el-tabs v-model="activeIndex" class="demo-tabs">
                    <el-tab-pane label="测试样例" name="first">
                        <div style="margin: 10px 0px;">输入：</div>
                        <el-mention v-model="testCase" type="textarea" style="width: 100%;" :placeholder="caseT.input">
                        </el-mention>
                        <div style="margin: 10px 0px;">输出：</div>
                        <el-mention v-model="testCase" type="textarea" style="width: 100%;margin-bottom: 20px;" :placeholder="caseT.output">
                        </el-mention>
                        <div style="display: flex;justify-content: space-between;">
                            <div style="display: flex;">
                                <el-button style="background-color: rgba(64, 158, 255, 0);color:rgba(64, 158, 255);" type="primary" size="default" @click="">+ 添加用例</el-button>
                                <el-button style="background-color: transparent;color:gray" type="info" size="default" @click="">清空</el-button>
                                
                            </div>
                            <div style="display: flex;">
                                <el-button type="success" size="default" @click="" icon="Position">运行</el-button>
                                <el-button type="primary" size="default" @click="" icon="Pointer">提交</el-button>
                            </div>
                        </div>
                    </el-tab-pane>
                    <el-tab-pane label="运行结果" name="second">运行结果</el-tab-pane>
                </el-tabs>

            </el-card>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CodeEditor from '../../utils/CodeEditor.vue'

const testCase = ref()


const activeIndex = ref('first')

const code = ref('')
let selectLanguage = ref('cpp')

const handleEditorChange = (value: any) => {
    console.log('content 变化', value)
}

const caseT = {
    input: '[-1, 0, 3, 5, 9, 12]\n9',
    output: '4',
}

const problemDetail = ref({
    problem: {
        title: "二分查找",
        path: "首页>题库>二分查找",
        tags: [
            { name: "算法", color: "#3498db" },
            { name: "数组", color: "#2ecc71" },
            { name: "二分法", color: "#9b59b6" },
            { name: "中等", color: "#f39c12" }
        ],
        statistics: {
            submissions: 1248,
            acceptance_rate: 65.2
        },
        description: "给定一个n个元素有序的（升序）整型数组nums和一个目标值target，写一个函数搜索nums中的target，如果目标值存在返回下标，否则返回-1。",
        examples: [

        ],
        constraints: [
            "1 <= nums.length <= 10^4",
            "-10^4 < nums[i], target < 10^4",
            "nums中的所有元素都是唯一的",
            "nums已按升序排列"
        ]
    },
    test_cases: [
        {
            case_id: 1,
            input: {
                nums: [-1, 0, 3, 5, 9, 12],
                target: 9
            },
            expected_output: 4,
            explanation: "9出现在nums数组中，且下标为4"
        },
        {
            case_id: 2,
            input: {
                nums: [-1, 0, 3, 5, 9, 12],
                target: 2
            },
            expected_output: -1,
            explanation: "2不存在于nums数组中，因此返回-1"
        }
    ],
    hints: [
        '你可以假设 nums 中的所有元素是不重复的。',
        'n 将在 [1, 10000]之间。',
        'nums 的每个元素都将在 [-9999, 9999]之间。',
    ],
    metadata: {
        difficulty: "medium",
        time_complexity: "O(log n)",
        space_complexity: "O(1)"
    }
})

const languageOptions = ref([
    {
        id: 1,
        name: 'cpp',
        icon: 'mdi-language-cpp',
    },
    {
        id: 2,
        name: 'java',
        icon: 'mdi-language-java',
    },
    {
        id: 3,
        name: 'python',
        icon: 'mdi-language-python',
    },
    {
        id: 4,
        name: 'javascript',
        icon: 'mdi-language-javascript',
        compiled: false
    },
])

</script>

<style scoped lang="scss">
@media (max-width:768px) {
    .problem-detail{
        flex-direction: column;
    }
    .problem-left{
        margin-bottom: 15px;
    }
}
</style>