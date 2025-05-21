import { IronSession } from 'iron-session';

// 正确方式：扩展 IronSession 类型
export type ISession = IronSession & Record<string, any>;
