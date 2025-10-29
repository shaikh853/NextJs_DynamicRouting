import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Head>
        <title>Create Next App</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <h1>Home Page</h1>
      <Link href='/users'><h3>User's Page</h3></Link>
   
      <Link href="/posts"><h3>Posts</h3></Link>
    </div>
  );
}
