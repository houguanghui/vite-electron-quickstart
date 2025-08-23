import { loginResultContext } from '@/context';
import { login } from '@/services/ant-design-pro/api';
import { commitSession, getSession } from '@/utils/session.server';
import {
  AlipayCircleOutlined,
  LockOutlined,
  TaobaoCircleOutlined,
  UserOutlined,
  WeiboCircleOutlined,
} from '@ant-design/icons';
import {
  LoginForm,
  ProFormText,
} from '@ant-design/pro-components';
import { Space } from 'antd';
import {  redirect, unstable_RouterContextProvider, useFetcher } from "react-router";

const iconStyles = {
  marginInlineStart: '16px',
  color: 'rgba(0, 0, 0, 0.2)',
  fontSize: '24px',
  verticalAlign: 'middle',
  cursor: 'pointer',
};

export async function loader({  }: { request: Request, context: unstable_RouterContextProvider }) {
  const session =  await getSession(document.cookie)
  const accessToken =  session.get("accessToken")
  if (!!accessToken) {
    return redirect("/")
  }
}

export async function action({ request, context }: { request: Request, context: unstable_RouterContextProvider }) {
  const form = await request.formData();
  const username: any = form.get("username");
  const password: any = form.get("password");
  const loginParams: API.LoginParams = {
    username,
    password,
  }

  let loginResult = await login(loginParams)

  if (loginResult.status == "error") {
    return
  }

  let sessionId = await getSession(document.cookie)
  sessionId.set("accessToken", loginResult.accessToken || "")
  document.cookie = await commitSession(sessionId)
  localStorage.setItem("accessToken", loginResult.accessToken || "")
  context.set(loginResultContext, loginResult)
  return redirect("/")
}

export default () => {
  const fetcher = useFetcher();

    return (
        <>
        <LoginForm
            onFinish={async (params) => {
             await fetcher.submit({
                username: params.username,
                password: params.password
              },{
                action: "/user/login",
                method: "POST",
                encType: "application/x-www-form-urlencoded"
              })
            }}
            title="Github"
            subTitle="全球最大的代码托管平台"
            actions={
            <Space>
                其他登录方式
                <AlipayCircleOutlined style={iconStyles} />
                <TaobaoCircleOutlined style={iconStyles} />
                <WeiboCircleOutlined style={iconStyles} />
            </Space>
            }
        >
            <ProFormText
            name="username"
            fieldProps={{
                size: 'large',
                prefix: <UserOutlined className={'prefixIcon'} />,
            }}
            placeholder={'用户名: admin or user'}
            rules={[
                {
                required: true,
                message: '请输入用户名!',
                },
            ]}
            />
            <ProFormText.Password
            name="password"
            fieldProps={{
                size: 'large',
                prefix: <LockOutlined className={'prefixIcon'} />,
            }}
            placeholder={'密码: ant.design'}
            rules={[
                {
                required: true,
                message: '请输入密码！',
                },
            ]}
            />
        </LoginForm>
        </>
    );
};