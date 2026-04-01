"use client";

import { getBlogsActions } from "@/actions/blog.action";
import React, { useEffect, useState } from "react";

const AboutPage = () => {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      const { data, error } = await getBlogsActions();
      setData(data);
      setError(error);
    };

    fetchBlogs();
  }, []);

  console.log(data);

  return (
    <div>
      <h1>AboutPage</h1>

    
    </div>
  );
};

export default AboutPage;