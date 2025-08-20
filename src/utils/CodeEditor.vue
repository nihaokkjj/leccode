<template>
  <div ref="editorContainer" style="width: 100%;height: 300px;"></div>
</template>

<script setup>
import * as monaco from 'monaco-editor';
import { ref, onMounted, toRaw } from 'vue';

const props = defineProps({
  modelValue: String,
  language: String
})
const emits = defineEmits(['change'])

const editor = ref(null)
const editorContainer = ref(null)

onMounted(() => {
  console.log(props.language)
  setTimeout(() => {
    editor.value = monaco.editor.create(editorContainer.value, {
      value: props.value || '',
      language: props.language || 'javascript',
      minimap: {				
          enabled: true,
      },
      colorDecorators: true,		//颜色装饰器
      readOnly: false,			//是否开启已读功能
      theme: "vs",			//主题
    });

    // 监听编辑器内容变化
    editor.value.onDidChangeModelContent(() => {
      // 触发父组件的 change 事件，通知编辑器内容变化
      emits('change', toRaw(editor.value).getValue());
    });
  },100)
});

</script>

<style lang="scss">
.monaco-editor {
  width: 100% !important;
  height: 100% !important;
}
</style>