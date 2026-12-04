'use client';
import React, { useMemo } from 'react';
import type { ThreePointComponentWrapperProps } from './types';
import { eventsDataSchemaList } from './actions';
import ThreePointComponentComponent from './index';
import { useDispatch } from 'react-redux';


/**
 * 组件逻辑: 三点组件
 */
const ThreePointComponentWrapper: React.FC<ThreePointComponentWrapperProps> = (props) => {
  /*
   * 前置代码数据区域
   * 自定义代码区域
   * [YOUR CODE HERE]
   */


  /*
   * [END OF YOUR CODE]
   */
  /*
   * 参考代码生成区域
   * 可以删除或者注释
   * 不可编辑后直接使用
   */
  const dispatch = useDispatch();
  // 内部数据: 登录用户(loggedinUser)
  const { loggedinUser } = props;
  // 内部数据: IM会话ID(conversationId)
  const { conversationId } = props;
  // 内部数据: 对话文件列表(dialogueFileList)
  const { dialogueFileList } = props;
  // 内部数据: 对话数据模式列表(dialogueDataSchemaList)
  const { dialogueDataSchemaList } = props;
  // 内部数据: 选中的schema预览Url(previewUrlOfSelectedSchema)
  const { previewUrlOfSelectedSchema } = props;
  const actions = {
    // 组件dataSchemaList事件响应触发的交互入口
    eventsDataSchemaList: useMemo(() => eventsDataSchemaList(dispatch), [dispatch]),
  };

  /*
   * end
   */

  /*
   * 获取父组件传值
   * 定义当前组件数据
   * 定义静态变量
   * 获取组件redux数据
   * 获取组件挂载模型数据
   * 获取组件挂载流程数据
   * 装配子组件数据
   * 自定义代码区域
   * [YOUR CODE HERE]
   */


  /*
   * [END OF YOUR CODE]
   */
  return (
    <ThreePointComponentComponent 
      loggedinUser={loggedinUser}
      conversationId={conversationId}
      dialogueFileList={dialogueFileList}
      dialogueDataSchemaList={dialogueDataSchemaList}
      previewUrlOfSelectedSchema={previewUrlOfSelectedSchema}
      onOpenSchemaEditor={props.onOpenSchemaEditor}
      actions={actions}
    />
  );
};

export default ThreePointComponentWrapper;
