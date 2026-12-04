import React from 'react';
import { Button } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useSearchParams } from 'next/navigation';
import QueryResultDataTableWrapper from '@/components/QueryResultDataTable/wrapper';
import { closeFilePreview, useFilePreview } from './filePreviewSession';
import RightpMenuWrapper from '@/components/RightpMenu/wrapper';
import ModelCanvasWrapper from '@/components/ModelCanvas/wrapper';
import TableVisualizationWrapper from '@/components/TableVisualization/wrapper';
import CollaborativeFlowWrapper from '@/components/CollaborativeFlow/wrapper';
import SchemaCanvas from '@/components/SchemaCanvas';
import styles from './index.module.css';
import type { PanelProps } from './types';

/**
 * 组件布局: 面板
 */
const PanelComponent: React.FC<PanelProps> = (props) => {
  const conversationId = useSearchParams().get('id') ?? 'new';
  const filePreview = useFilePreview(conversationId);

  return (
    <>
      <div
        className={styles.div}
      >
        <div
          className={styles.panelContainer}
        >
          <div
            className={styles.panelContainerDiv0}
          >
            <RightpMenuWrapper/>
          </div>
          <div
            className={styles.panelContainerDiv1}
          >
            {props.activeSubpanel === 'data' && (filePreview ? <div className={styles.filePreview}>
              <div className={styles.filePreviewHeader}><Button icon={<ArrowLeftOutlined />} onClick={() => closeFilePreview(conversationId)}>返回数据画布</Button><strong title={filePreview.name}>{filePreview.name}</strong></div>
              <QueryResultDataTableWrapper key={filePreview.url} fileUrl={filePreview.url} />
            </div> : <SchemaCanvas />)}
            { props.canvasVisible && props.activeSubpanel !== 'data' && (<ModelCanvasWrapper
              diagramRef={props.diagramRef}
              toolbarConfig={props.toolbarConfig}
            />)}
            { props.tableVisualizationVisible && props.activeSubpanel !== 'data' && (<TableVisualizationWrapper
              previewUrlOfSelectedSchema={props.previewUrlOfSelectedSchema}
            />)}
            { props.collaborativeFlowVisible && (<CollaborativeFlowWrapper/>)}
          </div>
        </div>
      </div>
    </>
  );
};

export default PanelComponent;
