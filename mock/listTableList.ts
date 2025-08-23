import { MockMethod,  } from 'vite-plugin-mock';
import dayjs from 'dayjs';

// 生成模拟数据
const genList = (current: number, pageSize: number): API.RuleListItem[] => {
  const tableListDataSource: API.RuleListItem[] = [];

  for (let i = 0; i < pageSize; i += 1) {
    const index = (current - 1) * 10 + i;
    tableListDataSource.push({
      key: index,
      disabled: i % 6 === 0,
      href: 'https://ant.design',
      avatar: [
        'https://gw.alipayobjects.com/zos/rmsportal/eeHMaZBwmTvLdIwMfBpg.png',
        'https://gw.alipayobjects.com/zos/rmsportal/udxAbMEhpwthVVcjLXik.png',
      ][i % 2],
      name: `TradeCode ${index}`,
      owner: '曲丽丽',
      desc: '这是一段描述',
      callNo: Math.floor(Math.random() * 1000),
      status: Math.floor(Math.random() * 10) % 4,
      updatedAt: dayjs().format('YYYY-MM-DD'),
      createdAt: dayjs().format('YYYY-MM-DD'),
      progress: Math.ceil(Math.random() * 100),
    });
  }
  tableListDataSource.reverse();
  return tableListDataSource;
};

let tableListDataSource = genList(1, 100);

export default [
  {
    url: '/api/rule',
    method: 'get',
    response: ({ query }: any) => {
      const { current = 1, pageSize = 10, name, sorter, filter } = query;
      
      // 分页
      let dataSource: any = [...tableListDataSource].slice(
        (Number(current) - 1) * Number(pageSize),
        Number(current) * Number(pageSize),
      );

      // 排序
      if (sorter) {
        const sorterObj = JSON.parse(sorter as string);
        dataSource = dataSource.sort((prev:any, next:any) => {
          let sortNumber = 0;
          (Object.keys(sorterObj) as Array<keyof API.RuleListItem>).forEach((key) => {
            const nextSort = Number(next[key]) || 0;
            const preSort = Number(prev[key]) || 0;
            if (sorterObj[key] === 'descend') {
              sortNumber += preSort - nextSort;
            } else {
              sortNumber += nextSort - preSort;
            }
          });
          return sortNumber;
        });
      }

      // 过滤
      if (filter) {
        const filterObj = JSON.parse(filter as string) as Record<string, string[]>;
        if (Object.keys(filterObj).length > 0) {
          dataSource = dataSource.filter((item) => 
            (Object.keys(filterObj) as Array<keyof API.RuleListItem>).some((key) => 
              !filterObj[key] || filterObj[key].includes(String(item[key])))
          );
        }
      }

      // 名称搜索
      if (name) {
        dataSource = dataSource.filter(data => 
          data.name.includes(name as string)
        );
      }

      return {
        data: dataSource,
        total: tableListDataSource.length,
        success: true,
        pageSize: Number(pageSize),
        current: Number(current),
      };
    },
  },
  {
    url: '/api/rule',
    method: 'post',
    timeout: 200,
    response: ({ body }:any) => {
      const { method, name, desc, key } = body;

      switch (method) {
        case 'delete':
          tableListDataSource = tableListDataSource.filter(
            item => !key.includes(item.key)
          );
          return {
            list: tableListDataSource,
            pagination: { total: tableListDataSource.length },
          };

        case 'post':
          const newItem: API.RuleListItem = {
            key: tableListDataSource.length,
            href: 'https://ant.design',
            avatar: [
              'https://gw.alipayobjects.com/zos/rmsportal/eeHMaZBwmTvLdIwMfBpg.png',
              'https://gw.alipayobjects.com/zos/rmsportal/udxAbMEhpwthVVcjLXik.png',
            ][Math.ceil(Math.random() * 10000) % 2],
            name,
            owner: '曲丽丽',
            desc,
            callNo: Math.floor(Math.random() * 1000),
            status: Math.floor(Math.random() * 10) % 2,
            updatedAt: dayjs().format('YYYY-MM-DD'),
            createdAt: dayjs().format('YYYY-MM-DD'),
            progress: Math.ceil(Math.random() * 100),
          };
          tableListDataSource.unshift(newItem);
          return newItem;

        case 'update':
          let updatedItem = {};
          tableListDataSource = tableListDataSource.map(item => {
            if (item.key === key) {
              updatedItem = { ...item, desc, name };
              return updatedItem;
            }
            return item;
          });
          return updatedItem;

        default:
          return {
            list: tableListDataSource,
            pagination: { total: tableListDataSource.length },
          };
      }
    },
  },
] as MockMethod[];