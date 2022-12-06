import axios from "axios";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import CommandPallete from "../components/CommandPallete";
import Layout from "../components/Layout";
import styles from "../styles/Home.module.css";

export default function Home() {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    const getLinks = async () => {
      const res = await axios("http://localhost:3001/links");
      setLinks(res.data);
    };

    getLinks();
  }, []);

  return (
    <>
      <Layout links={links}>
        <div className="flex flex-col mt-8  items-center">
          <h1 className="text-3xl font-bold text-gray-600">Hello AI Links</h1>
          <p>Here are the links:</p>
          {links.map((link) => {
            return (
              <a
                href={link.link}
                className="p-4 shadow-md rounded-md border-gray-500"
              >
                <p className="text-xl text-gray-500">{link.title}</p>
                <p>{link.link}</p>
              </a>
            );
          })}
        </div>
      </Layout>
    </>
  );
}
