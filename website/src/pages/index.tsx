import Head from "next/head";

import DefaultIndex from "./[lang]/index";

export default function Index() {
  return (
    <>
      <Head>
        <link rel="canonical" href="https://pasonkhan.com" />
      </Head>
      <DefaultIndex />
    </>
  );
}
