import React from 'react';
import { Button, Input } from 'antd';
import { DatabaseOutlined } from '@ant-design/icons';
import GroupChatSettingAvatarWrapper from '@/components/GroupChatSettingAvatar/wrapper';
import GroupFileWrapper from '@/components/GroupFile/wrapper';
import DataSchemaWrapper from '@/components/DataSchema/wrapper';
import styles from './index.module.css';
import type { ThreePointComponentProps } from './types';

/**
 * 组件布局: 三点组件
 */
const ThreePointComponentComponent: React.FC<ThreePointComponentProps> = (props) => {

  return (
    <>
      <div
        className={styles.threeOclock}
      >
        <div
          className={styles.threeOclockDiv0}
        >
          <Input
            className={styles.threeOclockDiv0Input0}
            placeholder="搜索群成员"
          />
        </div>
        <div
          className={styles.threeOclockDiv1}
        >
          <div
            className={styles.threeOclockDiv1Div0}
          >
            <GroupChatSettingAvatarWrapper/>
            <div
              className={styles.threeOclockDiv1Div0Div1}
            >
              <div
                className={styles.threeOclockDiv1Div0Div1Div0}
              >
                <p
                  className={styles.threeOclockDiv1Div0Div1Div0P0}
                >
                  {`+`}
                </p>
              </div>
              <p
                className={styles.threeOclockDiv1Div0Div1P1}
              >
                {`添加`}
              </p>
            </div>
            <div
              className={styles.threeOclockDiv1Div0Div2}
            >
              <div
                className={styles.threeOclockDiv1Div0Div2Div0}
              >
                <p
                  className={styles.threeOclockDiv1Div0Div2Div0P0}
                >
                  {`-`}
                </p>
              </div>
              <p
                className={styles.threeOclockDiv1Div0Div2P1}
              >
                {`移出`}
              </p>
            </div>
          </div>
          <div
            className={styles.threeOclockDiv1Div1}
          >
            <GroupFileWrapper
              dialogueFileList={props.dialogueFileList}
            />
          </div>
          <div
            className={styles.threeOclockDiv1Div2}
          >
            <div
              className={styles.threeOclockDiv1Div2Div0}
            >
              <Button icon={<DatabaseOutlined />} onClick={props.onOpenSchemaEditor}>编排数据 Schema</Button>
              <DataSchemaWrapper
                {...props.actions.eventsDataSchemaList}
                dialogueDataSchemaList={props.dialogueDataSchemaList}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ThreePointComponentComponent;
