import {
  InfoCircleFilled,
  LogoutOutlined,
  QuestionCircleFilled,
} from '@ant-design/icons';
import {
  Dropdown,
} from 'antd';
import { ProLayout } from '@ant-design/pro-components';
import { useState } from 'react';
import defaultProps from './_defaultProps';
import { Link, Outlet, unstable_RouterContextProvider, useFetcher } from 'react-router';
import { SelectLang } from '@/components/SelectLang/SelectLang';
import { useIntl } from '@/components/IntlProvider';
import { currentUser } from '@/services/ant-design-pro/api';
import { useLoaderData } from 'react-router';


export async function loader({  }: { request: Request, context: unstable_RouterContextProvider }) {
  const user = await currentUser()
  return user.data
}


export default () => {
  const [pathname, setPathname] = useState('/welcome');
  const { setLocal } = useIntl()||{setLocal:null}
  const user:API.CurrentUser = useLoaderData()
  let fetcher = useFetcher()

  return (
    <div
      id="test-pro-layout"
      style={{
        height: '100vh',
      }}
    >
      <ProLayout
        siderWidth={216}
        bgLayoutImgList={[
          {
            src: 'https://img.alicdn.com/imgextra/i2/O1CN01O4etvp1DvpFLKfuWq_!!6000000000279-2-tps-609-606.png',
            left: 85,
            bottom: 100,
            height: '303px',
          },
          {
            src: 'https://img.alicdn.com/imgextra/i2/O1CN01O4etvp1DvpFLKfuWq_!!6000000000279-2-tps-609-606.png',
            bottom: -68,
            right: -45,
            height: '303px',
          },
          {
            src: 'https://img.alicdn.com/imgextra/i3/O1CN018NxReL1shX85Yz6Cx_!!6000000005798-2-tps-884-496.png',
            bottom: 0,
            left: 0,
            width: '331px',
          },
        ]}
        {...defaultProps}
        location={{
          pathname,
        }}
        selectedKeys={[pathname]}
        avatarProps={{
          src: user.avatar,
          size: 'small',
          title: user.name,
          render: (props, dom) => {
            return (
              <Dropdown 
                menu={{
                  items: [
                    {
                      key: 'logout',
                      icon: <LogoutOutlined />,
                      label: '退出登录',
                    },
                  ],
                  onClick: ({key})=>{
                    key==="logout"&&fetcher.submit({},  { action: "/user/logout", method: "POST",})
                  }
                }}
              >
                {dom}
              </Dropdown>
            );
          },
        }}
        actionsRender={(props) => {
          if (props.isMobile) return [];
          return [
            <SelectLang onItemClick={(item)=>{
              setLocal&&setLocal(item.key)
            }} locale='zh-CN' messages={["zh-CN", "zh-TW", "pt-BR", "ja-JP", "id-ID", "fa-IR", "en-US", "bn-BD"].reverse()}/>,
            <InfoCircleFilled key="InfoCircleFilled" />,
            <QuestionCircleFilled key="QuestionCircleFilled" />,
          ];
        }}
        menuItemRender={(item, dom) => (
          <div
            onClick={() => {
              setPathname(item.path || pathname);
            }}
          >
            <Link to={{pathname: item.path}}>{dom}</Link>
          </div>
        )}
        onPageChange={()=>{
        }}
      >
        <Outlet />
      </ProLayout>
    </div>
  );
};