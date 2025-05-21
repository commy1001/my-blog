'use client';

import { useState } from 'react';
import { nAvs } from './config';
import styles from './index.module.scss';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Button } from 'antd';
import Login from '../Login';
import '@ant-design/v5-patch-for-react-19';

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  console.log(router);
  const [isShowLogin, setIsShowLogin] = useState(false);

  const handleGotoEditorPage = () => {};
  const handleLogin = () => {
    setIsShowLogin(true);
  };
  const handleClose = () => {
    setIsShowLogin(false);
  };
  return (
    <>
      <div className={styles.navbar}>
        <section className={styles.logArea}>BLOG-C</section>
        <section className={styles.LinkArea}>
          {nAvs?.map((nav) => (
            <Link key={nav.label} href={nav.value}>
              <span className={pathname === nav?.value ? styles.active : ''}>
                {nav?.label}
              </span>
            </Link>
          ))}
        </section>
        <section className={styles.operationArea}>
          <Button onClick={handleGotoEditorPage}>写文章</Button>
          <Button type="primary" onClick={handleLogin}>
            登录
          </Button>
        </section>
        <Login isShow={isShowLogin} onClose={handleClose} />
      </div>
    </>
  );
};
export default Navbar;
